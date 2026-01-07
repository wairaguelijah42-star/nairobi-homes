import { properties, Property } from "./data";

export type Intent =
    | 'greeting'
    | 'search_house'
    | 'give_location'
    | 'give_budget'
    | 'ask_for_more_options'
    | 'ask_property_details'
    | 'ask_general_question'
    | 'confirm'
    | 'small_talk'
    | 'unknown';

export interface UserContext {
    location?: string;
    budget?: number;
    type?: string;
    amenities?: string[];
    selectedListingId?: string;
    lastShownProperties?: Property[];
    shownListingIds: string[];
    lastIntent?: Intent;
}

export interface ChatResponse {
    content: string;
    updatedContext: UserContext;
}

// --- ENTITY EXTRACTION ---

export const extractEntities = (text: string, currentContext: UserContext): UserContext => {
    const lowerText = text.toLowerCase();
    const newContext = { ...currentContext };

    if (!newContext.amenities) newContext.amenities = [];

    // Extract Location
    const dbLocations = Array.from(new Set(properties.map(p => p.location.split(",")[0].trim())));
    const commonLocations = [
        "kilimani", "westlands", "roysambu", "ngara", "kileleshwa", "lavington",
        "uthiru", "kahawa", "cbd", "upper hill", "lower kabete", "south b",
        "south c", "parklands", "kangemi", "zimmerman", "kasarani", "dagoretti",
        "pangani", "juja", "pipeline", "waiyaki way", "thika road", "ruaka", "ngong road"
    ];
    const allLocations = Array.from(new Set([...dbLocations.map(l => l.toLowerCase()), ...commonLocations]));

    // Sort locations by length (descending) to match "South B" before "South" if it existed
    allLocations.sort((a, b) => b.length - a.length);

    const foundLocation = allLocations.find(loc => lowerText.includes(loc));
    if (foundLocation) {
        // Capitalize properly
        newContext.location = foundLocation.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }

    // Extract Type
    if (lowerText.includes("bedsitter") || lowerText.includes("studio")) newContext.type = "Bedsitter";
    else if (lowerText.includes("1 bedroom") || lowerText.includes("one bedroom")) newContext.type = "1 Bedroom";
    else if (lowerText.includes("2 bedroom") || lowerText.includes("two bedroom")) newContext.type = "2 Bedroom";
    else if (lowerText.includes("3 bedroom") || lowerText.includes("three bedroom")) newContext.type = "3 Bedroom";
    else if (lowerText.includes("single room")) newContext.type = "Single Room";

    // Extract Budget
    // Handle "20k", "20000", "20,000"
    const cleanText = text.replace(/,/g, "");
    // Match numbers that might be followed by 'k'
    const budgetMatch = cleanText.match(/(\d+)(k|000)?/i);
    if (budgetMatch) {
        // We need to be careful not to pick up "1 bedroom" as budget 1
        // So we check if the number is reasonably large or has 'k'
        let amount = parseInt(budgetMatch[1]);
        const isK = cleanText.toLowerCase().includes("k") && !cleanText.toLowerCase().includes("kilimani"); // avoid false positive if location has k? unlikely but safe

        // Better regex for K: (\d+)\s*k
        const kMatch = cleanText.match(/(\d+)\s*k/i);
        if (kMatch) {
            amount = parseInt(kMatch[1]) * 1000;
        } else if (amount < 100) {
            // If amount is small and no 'k', ignore it (likely bedroom count or random number)
            // Unless user explicitly said "budget is 500" (unlikely for house)
        }

        if (amount > 1000) newContext.budget = amount;
    }

    // Extract Amenities
    const amenityKeywords: Record<string, string> = {
        "water": "Water",
        "security": "Security",
        "cctv": "CCTV",
        "parking": "Parking",
        "wifi": "WiFi",
        "internet": "WiFi",
        "pool": "Swimming Pool",
        "gym": "Gym",
        "balcony": "Balcony",
        "lift": "Lift",
        "elevator": "Lift",
        "borehole": "Borehole"
    };

    Object.keys(amenityKeywords).forEach(key => {
        if (lowerText.includes(key)) {
            if (!newContext.amenities!.includes(amenityKeywords[key])) {
                newContext.amenities!.push(amenityKeywords[key]);
            }
        }
    });

    return newContext;
};

// --- INTENT DETECTION ---

export const detectIntent = (text: string, ctx: UserContext): Intent => {
    const lower = text.toLowerCase();
    const words = lower.split(/\s+/);

    // 1. General Question (High Priority)
    // If it starts with "how", "what", "is there", "do you have" AND doesn't look like a search query
    if (
        (lower.startsWith("how") || lower.startsWith("what") || lower.startsWith("is there") || lower.includes("?")) &&
        !lower.includes("looking for") && !lower.includes("find") && !lower.includes("search")
    ) {
        // Distinguish between "What is the price?" (details) and "How far is it?" (general)
        // If we are viewing a property, "how much" might be details.
        // But generally, "how far", "is it safe", "water availability" are general questions.
        if (lower.includes("far") || lower.includes("distance") || lower.includes("safe") || lower.includes("water") || lower.includes("furnished")) {
            return 'ask_general_question';
        }
    }

    // 2. Greeting
    if (["hi", "hello", "hey", "niaje", "mambo", "sasa", "good morning", "good evening"].some(w => lower === w || lower.startsWith(w + " "))) {
        if (words.length < 4) return 'greeting';
    }

    // 3. Ask for more options
    if (["more", "other", "else", "different", "another"].some(w => lower.includes(w))) {
        if (lower.includes("option") || lower.includes("house") || lower.includes("listing") || lower.includes("one")) {
            return 'ask_for_more_options';
        }
    }

    // 4. Confirm
    if (["yes", "sure", "yeah", "yep", "okay", "ok", "sawa"].some(w => lower === w || lower.startsWith(w + " "))) {
        if (words.length < 4) return 'confirm';
    }

    // 5. Small Talk
    if (["nice", "cool", "thanks", "thank you", "awesome", "good", "great", "love it"].some(w => lower.includes(w))) {
        if (words.length < 5) return 'small_talk';
    }

    // 6. Property Details
    if (["details", "info", "more info", "tell me more", "describe"].some(w => lower.includes(w))) {
        return 'ask_property_details';
    }

    // Check for entities to help decide
    const tempCtx = extractEntities(text, { ...ctx });

    // 7. Give Location
    // If location detected AND it's different or user just typed the location name
    if (tempCtx.location && (!ctx.location || tempCtx.location !== ctx.location || words.length < 5)) {
        return 'give_location';
    }

    // 8. Give Budget
    if (tempCtx.budget && (!ctx.budget || tempCtx.budget !== ctx.budget || words.length < 5)) {
        return 'give_budget';
    }

    // 9. Search House (Explicit)
    if (["house", "apartment", "home", "looking for", "find", "search", "need", "want"].some(w => lower.includes(w))) {
        return 'search_house';
    }

    // 10. Fallback: If we have location or budget but didn't catch above
    if (tempCtx.location || tempCtx.budget) return 'search_house';

    return 'unknown';
};

// --- SEARCH LOGIC ---

const findMatches = (ctx: UserContext, excludeIds: string[] = []): Property[] => {
    return properties.filter(p => {
        if (excludeIds.includes(p.id)) return false;

        const locMatch = ctx.location ? p.location.toLowerCase().includes(ctx.location.toLowerCase()) : true;
        const typeMatch = ctx.type ? p.type.toLowerCase() === ctx.type.toLowerCase() : true;
        // Budget: Allow up to 20% variance if exact match not found? For now strict <= budget * 1.2
        const budgetMatch = ctx.budget ? p.price <= (ctx.budget * 1.2) : true;

        // Amenities: Soft match. If user asks for many, we shouldn't return 0 just because one is missing.
        // But for now, let's keep it simple: if specified, prefer matches.
        // Let's not filter strictly by amenities to avoid empty results, but we can rank them?
        // For this implementation, we'll filter strictly if it's a critical amenity like "Water" (which we map to Borehole often)

        return locMatch && typeMatch && budgetMatch;
    });
};

const findSimilar = (ctx: UserContext, excludeIds: string[] = []): Property[] => {
    // Relax location first, then budget
    return properties.filter(p => {
        if (excludeIds.includes(p.id)) return false;
        // Match budget OR location
        const locMatch = ctx.location ? p.location.toLowerCase().includes(ctx.location.toLowerCase()) : false;
        const budgetMatch = ctx.budget ? Math.abs(p.price - (ctx.budget)) < 5000 : false;
        return locMatch || budgetMatch;
    });
};

// --- FORMATTING ---

const formatListing = (p: Property) => {
    return `• **${p.title}**\n• ${p.price.toLocaleString()} KSh\n• ${p.type}\n• ${p.amenities.slice(0, 3).join(", ")}\n![Image](${p.image})`;
};

const formatDetails = (p: Property) => {
    const security = p.amenities.find(a => a.toLowerCase().includes("security") || a.toLowerCase().includes("cctv") || a.toLowerCase().includes("gate")) || "Secure area";
    const water = p.amenities.find(a => a.toLowerCase().includes("water")) || "Water available";
    return `The **${p.title}** goes for **${p.price.toLocaleString()} KSh**.\n\nIt features:\n• ${p.type}\n• Located in ${p.location}\n• Amenities: ${p.amenities.join(", ")}\n• ${p.description}\n\n**Water Availability**: ${water}\n**Security**: ${security}\n\n![Image](${p.image})`;
};

// --- RESPONSE GENERATION ---

export const generateResponse = (text: string, ctx: UserContext): ChatResponse => {
    let updatedContext = extractEntities(text, ctx);
    const intent = detectIntent(text, updatedContext);
    updatedContext.lastIntent = intent;

    console.log(`[ChatLogic] Text: "${text}" -> Intent: ${intent}`);

    switch (intent) {
        case 'greeting':
            return {
                content: "Hello! 👋 I'm your Nairobi Homes assistant. I can help you find a house within your budget. Which area are you interested in?",
                updatedContext
            };

        case 'ask_general_question':
            // Answer directly. Do NOT show listings.
            // Simple heuristic answers for demo purposes
            let answer = "That depends on the specific property. Most of our listings have reliable water and security.";
            if (text.toLowerCase().includes("far") || text.toLowerCase().includes("distance")) {
                answer = "Most properties are within 20-40 minutes of the CBD depending on traffic.";
            } else if (text.toLowerCase().includes("water")) {
                answer = "Water availability varies by neighborhood, but we prioritize listings with boreholes or constant supply.";
            }
            return {
                content: `${answer} Would you like to see the property details or look for other houses?`,
                updatedContext
            };

        case 'small_talk':
            return {
                content: "Great! Want to explore more options?",
                updatedContext
            };

        case 'confirm':
            return {
                content: "Awesome! Would you like to contact the landlord or see more homes?",
                updatedContext
            };

        case 'ask_property_details':
            if (updatedContext.lastShownProperties && updatedContext.lastShownProperties.length > 0) {
                // Try to find specific name match in the last shown list
                const mentioned = updatedContext.lastShownProperties.find(p => text.toLowerCase().includes(p.title.toLowerCase()));
                const target = mentioned || updatedContext.lastShownProperties[0]; // Default to first if ambiguous
                updatedContext.selectedListingId = target.id;
                return { content: formatDetails(target), updatedContext };
            }
            return { content: "I can show you details if you select a property first. Which area are you looking in?", updatedContext };

        case 'ask_for_more_options':
            // Show different houses
            if (updatedContext.location || updatedContext.budget) {
                const matches = findMatches(updatedContext, updatedContext.shownListingIds);
                if (matches.length > 0) {
                    const toShow = matches.slice(0, 3);
                    updatedContext.lastShownProperties = toShow;
                    updatedContext.shownListingIds = [...updatedContext.shownListingIds, ...toShow.map(p => p.id)];
                    const listStr = toShow.map(formatListing).join("\n\n");
                    return {
                        content: `Here are some more options:\n\n${listStr}\n\nWant details on any of these?`,
                        updatedContext
                    };
                } else {
                    // Try similar if no exact matches left
                    const similar = findSimilar(updatedContext, updatedContext.shownListingIds);
                    if (similar.length > 0) {
                        const toShow = similar.slice(0, 3);
                        updatedContext.lastShownProperties = toShow;
                        updatedContext.shownListingIds = [...updatedContext.shownListingIds, ...toShow.map(p => p.id)];
                        const listStr = toShow.map(formatListing).join("\n\n");
                        return {
                            content: `I've run out of exact matches, but check out these similar ones:\n\n${listStr}`,
                            updatedContext
                        };
                    }
                    return { content: "I've shown all the properties I have matching your criteria right now. Would you like to try a different location?", updatedContext };
                }
            }
            return { content: "Sure! Tell me which location or budget you're interested in.", updatedContext };

        case 'give_location':
            if (!updatedContext.budget) {
                return { content: `Got it, ${updatedContext.location}. What is your budget?`, updatedContext };
            }
        // If we have both, fall through to search
        // INTENTIONAL FALLTHROUGH to search logic below

        case 'give_budget':
            if (!updatedContext.location) {
                return { content: `Okay, ${updatedContext.budget} KSh. Which location do you prefer?`, updatedContext };
            }
        // If we have both, fall through to search
        // INTENTIONAL FALLTHROUGH

        case 'search_house':
            if (!updatedContext.location) {
                return { content: "Which location are you interested in? (e.g., Kilimani, Roysambu)", updatedContext };
            }
            if (!updatedContext.budget) {
                return { content: `What is your budget for a house in ${updatedContext.location}?`, updatedContext };
            }

            // Execute Search
            // Reset shown IDs if this is a fresh search (detected by intent change or just logic? Let's keep history to avoid repeats unless user explicitly resets, but here we might want to show best matches first even if shown before? No, rule says "Save shown properties... Do NOT show identical results twice")
            // Actually, if the user changes criteria (new location/budget), we should probably reset the "shown" filter for that new context?
            // For simplicity, we append to shownListingIds. If user switches back and forth, we might run out.
            // Let's clear shownListingIds if the location changes significantly?
            // For now, just filter.

            const matches = findMatches(updatedContext, updatedContext.shownListingIds);

            if (matches.length === 0) {
                // Try finding *any* matches even if shown before? No, rule says don't show identical.
                // Try similar.
                const similar = findSimilar(updatedContext, updatedContext.shownListingIds);
                if (similar.length > 0) {
                    const toShow = similar.slice(0, 3);
                    updatedContext.lastShownProperties = toShow;
                    updatedContext.shownListingIds = [...updatedContext.shownListingIds, ...toShow.map(p => p.id)];
                    const listStr = toShow.map(formatListing).join("\n\n");
                    return {
                        content: `I couldn't find an exact match in ${updatedContext.location} for ${updatedContext.budget}, but here are some similar options:\n\n${listStr}`,
                        updatedContext
                    };
                }
                return { content: `I couldn't find any properties in ${updatedContext.location} within that budget. Would you like to try a different area?`, updatedContext };
            }

            const toShow = matches.slice(0, 3);
            updatedContext.lastShownProperties = toShow;
            updatedContext.shownListingIds = [...updatedContext.shownListingIds, ...toShow.map(p => p.id)];
            const listStr = toShow.map(formatListing).join("\n\n");

            return {
                content: `Here are some houses in ${updatedContext.location} within your budget:\n\n${listStr}\n\nWould you like to see details for any of these?`,
                updatedContext
            };

        case 'unknown':
        default:
            return { content: "I'm not sure I understood. Could you clarify if you're looking for a house, or have a specific location in mind?", updatedContext };
    }
};
