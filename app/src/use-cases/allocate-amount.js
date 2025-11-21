export function allocateAmount(restWage, percentToInvest) {
    if (typeof restWage !== "number" || restWage < 0) {
        throw new Error("Invalid wage amount");
    }
    return restWage * percentToInvest;
}