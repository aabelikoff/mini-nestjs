export default function delay(value, ms) {
    return new Promise((r) => setTimeout(() => r(value), ms));
}
