import bgImage from "../assets/bg.jpg";
import img1 from "../assets/Beautiful house.jpg";
import img2 from "../assets/Luxury house design ✨️ 👌.jpg";
import img3 from "../assets/Superb & luxurious Banglo.jpg";
import img4 from "../assets/NocturnalAbstract_com.jpg";
import img5 from "../assets/download (15).jpg";
import img6 from "../assets/download (16).jpg";
import img7 from "../assets/download (17).jpg";
import img8 from "../assets/download (18).jpg";
import img9 from "../assets/download (19).jpg";
import img10 from "../assets/download (20).jpg";

export { bgImage };

export const localPropertyImages = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
];

/**
 * Returns a varied local property image based on an index, id, or fallback.
 */
export function getLocalPropertyImage(identifier, fallbackIndex = 0) {
    if (typeof identifier === "number") {
        return localPropertyImages[Math.abs(identifier) % localPropertyImages.length];
    }
    if (typeof identifier === "string" && identifier.length > 0) {
        let hash = 0;
        for (let i = 0; i < identifier.length; i++) {
            hash = (hash << 5) - hash + identifier.charCodeAt(i);
            hash |= 0;
        }
        return localPropertyImages[Math.abs(hash) % localPropertyImages.length];
    }
    return localPropertyImages[fallbackIndex % localPropertyImages.length];
}
