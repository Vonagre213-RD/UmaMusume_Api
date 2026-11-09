export function gametoraEventsTextDecoder(text: string, salt: number) {
    const key = `k${salt}`;
    const textBytes = Buffer.from(text, "base64");
    const keyBytes = Buffer.from(key, "utf-8");

    const unencryptedBytes = [];

    for (let i = 0; i < textBytes.length - 1; i++) {
        const dataByte = textBytes[i]!;

        const keyByte = keyBytes[i % keyBytes.length]!;

        unencryptedBytes.push(dataByte ^ keyByte);
    }

    const unencryptedText = Buffer.from(unencryptedBytes).toString("utf-8");

    return unencryptedText;
}
