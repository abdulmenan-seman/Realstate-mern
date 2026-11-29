import { localPropertyImages } from "./propertyImages";

export const DEMO_PROPERTIES = [
    {
        _id: "demo-1",
        title: "Modern Minimalist Villa with Pool",
        description:
            "Exquisite architectural masterpiece featuring floor-to-ceiling glass, private infinity pool, chef's gourmet kitchen, and panoramic skyline vistas in Beverly Hills.",
        price: 850000,
        currency: "$",
        listingType: "sale",
        propertyType: "villa",
        location: { city: "Los Angeles", area: "Beverly Hills", address: "1024 Sunset Boulevard" },
        specifications: { bedrooms: 5, bathrooms: 4, areaSqm: 420, parking: true, furnished: true },
        images: [
            { isCover: true, secureUrl: localPropertyImages[0] },
            { isCover: false, secureUrl: localPropertyImages[1] },
            { isCover: false, secureUrl: localPropertyImages[2] },
        ],
        owner: {
            fullName: "Sarah Jenkins",
            email: "sarah.jenkins@example.com",
            phone: "+1 (555) 234-5678",
        },
        approvalStatus: "approved",
        availabilityStatus: "available",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "demo-2",
        title: "Luxury Urban Penthouse Residence",
        description:
            "Sprawling multi-level penthouse overlooking Central Park. Features custom designer finishes, private elevator foyer, private rooftop terrace, and 24/7 concierge.",
        price: 4500,
        currency: "$",
        listingType: "rent",
        propertyType: "apartment",
        location: { city: "New York", area: "Manhattan", address: "432 Park Avenue, Penthouse B" },
        specifications: { bedrooms: 3, bathrooms: 3, areaSqm: 240, parking: true, furnished: true },
        images: [
            { isCover: true, secureUrl: localPropertyImages[1] },
            { isCover: false, secureUrl: localPropertyImages[3] },
            { isCover: false, secureUrl: localPropertyImages[4] },
        ],
        owner: {
            fullName: "Marcus Sterling",
            email: "marcus.sterling@example.com",
            phone: "+1 (555) 987-6543",
        },
        approvalStatus: "approved",
        availabilityStatus: "available",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "demo-3",
        title: "Superb & Luxurious Family Banglo",
        description:
            "Generously proportioned family sanctuary situated on a lush landscaped lot with a covered patio, outdoor kitchen, smart home automation, and private courtyard.",
        price: 680000,
        currency: "$",
        listingType: "sale",
        propertyType: "house",
        location: { city: "Miami", area: "Coral Gables", address: "780 Granada Boulevard" },
        specifications: { bedrooms: 4, bathrooms: 3, areaSqm: 350, parking: true, furnished: false },
        images: [
            { isCover: true, secureUrl: localPropertyImages[2] },
            { isCover: false, secureUrl: localPropertyImages[5] },
            { isCover: false, secureUrl: localPropertyImages[6] },
        ],
        owner: {
            fullName: "Elena Rostova",
            email: "elena.rostova@example.com",
            phone: "+1 (555) 345-6789",
        },
        approvalStatus: "approved",
        availabilityStatus: "available",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "demo-4",
        title: "Nocturnal Horizon Architectural Estate",
        description:
            "Striking contemporary hillside residence designed for seamless indoor-outdoor living, with walls of glass framing breath-taking ocean and city views.",
        price: 920000,
        currency: "$",
        listingType: "sale",
        propertyType: "villa",
        location: { city: "San Francisco", area: "Presidio Heights", address: "3200 Pacific Avenue" },
        specifications: { bedrooms: 6, bathrooms: 5, areaSqm: 510, parking: true, furnished: true },
        images: [
            { isCover: true, secureUrl: localPropertyImages[3] },
            { isCover: false, secureUrl: localPropertyImages[7] },
            { isCover: false, secureUrl: localPropertyImages[8] },
        ],
        owner: {
            fullName: "David Chen",
            email: "david.chen@example.com",
            phone: "+1 (555) 876-5432",
        },
        approvalStatus: "approved",
        availabilityStatus: "available",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "demo-5",
        title: "Contemporary Lakeside Haven",
        description:
            "Peaceful waterfront home featuring private boat slip, floor-to-ceiling windows facing the water, spacious deck, and expansive primary suite with spa bathroom.",
        price: 3200,
        currency: "$",
        listingType: "rent",
        propertyType: "house",
        location: { city: "Austin", area: "Lake Austin", address: "2400 Lake Austin Boulevard" },
        specifications: { bedrooms: 3, bathrooms: 2, areaSqm: 210, parking: true, furnished: false },
        images: [
            { isCover: true, secureUrl: localPropertyImages[4] },
            { isCover: false, secureUrl: localPropertyImages[9] },
        ],
        owner: {
            fullName: "Rachel Adams",
            email: "rachel.adams@example.com",
            phone: "+1 (555) 456-7890",
        },
        approvalStatus: "approved",
        availabilityStatus: "available",
        createdAt: new Date().toISOString(),
    },
    {
        _id: "demo-6",
        title: "Suburban Emerald Sanctuary",
        description:
            "Bright and open floor plan home nestled among towering trees. Upgraded quartz kitchen, finished basement with home theater, and oversized 2-car garage.",
        price: 540000,
        currency: "$",
        listingType: "sale",
        propertyType: "house",
        location: { city: "Seattle", area: "Bellevue", address: "14800 SE 24th Street" },
        specifications: { bedrooms: 4, bathrooms: 3, areaSqm: 290, parking: true, furnished: false },
        images: [
            { isCover: true, secureUrl: localPropertyImages[5] },
            { isCover: false, secureUrl: localPropertyImages[0] },
        ],
        owner: {
            fullName: "Jordan Lee",
            email: "jordan.lee@example.com",
            phone: "+1 (555) 654-3210",
        },
        approvalStatus: "approved",
        availabilityStatus: "available",
        createdAt: new Date().toISOString(),
    },
];

export function getDemoPropertyById(id) {
    return DEMO_PROPERTIES.find((p) => p._id === id);
}
