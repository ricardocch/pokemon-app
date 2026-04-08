export const formatIIntToFloat = (heightInDecimeters: number): string => {
    return (heightInDecimeters / 10).toFixed(2);
}