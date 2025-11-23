// src/utils/premiumCalculator.js

export const calculatePremium = (formData, selectedVehicleType) => {
    let basePremium = 0;
    let tpPremium = 0;
    let rsmdst = 0;
    let accidentCovers = 0;

    const sumInsured = parseFloat(formData.sumInsured) || 0;
    const age = parseInt(formData.ageOfVehicle) || 0;
    const eod = parseFloat(formData.eodAmount) || 0;
    const ncd = parseFloat(formData.noClaimDiscount) || 0;
    const directBusiness = formData.directBusiness;
    const towing = formData.towing;

    const passengerCount = parseInt(formData.unnamedPassenger) || 0;
    const driverCount = parseInt(formData.unnamedDriver) || 0;
    const helperCount = parseInt(formData.unnamedHelper) || 0;
    const conductorCount = parseInt(formData.unnamedConductor) || 0;

    if (selectedVehicleType === 'motorcycle') {
        basePremium = 3000;
        tpPremium = 1500;
        rsmdst = 550;
    } else if (selectedVehicleType === 'private') {
        basePremium = sumInsured * 0.009;
        tpPremium = 6000;
        rsmdst = 1475;
        accidentCovers = passengerCount * 700 + driverCount * 700;
    } else if (selectedVehicleType === 'taxi') {
        basePremium = 25000;
        tpPremium = 4500;
        rsmdst = 3025;
        accidentCovers = passengerCount * 700 + driverCount * 700;
    } else if (selectedVehicleType === 'goods') {
        basePremium = sumInsured * 0.0125;
        tpPremium = 6500;
        rsmdst = 2275;
        accidentCovers = driverCount * 700 + helperCount * 700 + conductorCount * 700;
    } else if (selectedVehicleType === 'passenger') {
        basePremium = sumInsured * 0.0125;
        tpPremium = 9000;
        rsmdst = 4600;
        accidentCovers = passengerCount * 700 + driverCount * 700 + helperCount * 700;
    } else if (selectedVehicleType === 'electric_moto') {
        basePremium = sumInsured * 0.015;
        tpPremium = 1900;
        rsmdst = 772;
    }

    const eodPercentageMap = {
        motorcycle: 20,
        private: 25,
        taxi: 15,
        goods: 25,
        tractor: 25,
        passenger: 10,
        tempo: 10,
        electric: 0,
        electric_moto: 20,
    };

    const eodPercentage = eodPercentageMap[selectedVehicleType] || 0;
    let eodDeduction = basePremium * (eodPercentage / 100);

    let compulsoryExcess = 0;
    if (selectedVehicleType === 'motorcycle') {
        compulsoryExcess = 500;
    } else if (["private", "taxi", "electric"].includes(selectedVehicleType)) {
        compulsoryExcess = age <= 5 ? 1000 : age <= 10 ? 2000 : 3000;
    } else if (["goods", "tractor", "passenger", "tempo"].includes(selectedVehicleType)) {
        compulsoryExcess = age <= 5 ? 2000 : age <= 10 ? 4000 : 6000;
    }

    let normalPremium = basePremium - eodDeduction - compulsoryExcess;
    normalPremium = normalPremium * (1 - ncd / 100);
    if (directBusiness) normalPremium *= 0.975;
    if (selectedVehicleType === 'electric_moto') normalPremium *= 0.75;
    if (towing) normalPremium += ["goods", "tractor", "passenger", "tempo"].includes(selectedVehicleType) ? 500 : 200;

    tpPremium *= 1 - ncd / 100;

    const totalBeforeTax = normalPremium + tpPremium + rsmdst + accidentCovers;
    const vat = totalBeforeTax * 0.13;
    const stampDuty = 20;
    const totalPremium = totalBeforeTax + vat + stampDuty;

    return {
        normalPremium: normalPremium.toFixed(2),
        tpPremium: tpPremium.toFixed(2),
        rsmdst: rsmdst.toFixed(2),
        accidentCovers: accidentCovers.toFixed(2),
        totalBeforeTax: totalBeforeTax.toFixed(2),
        vat: vat.toFixed(2),
        stampDuty: stampDuty.toFixed(2),
        totalPremium: totalPremium.toFixed(2),
    };
};
