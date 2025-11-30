// src/utils/premiumCalculator.js

export const calculatePremium = (formData, selectedVehicleType) => {
    let basePremium = 0;
    let tpPremium = 0;
    let rsmdst = 0;
    let accidentCovers = 0;
    let detailedBreakdown = {};

    const sumInsured = parseFloat(formData.sumInsured) || 0;
    const age = parseInt(formData.ageOfVehicle) || 0;
    const ncd = parseFloat(formData.noClaimDiscount) || 0;
    const directBusiness = formData.directBusiness;
    const terrorismCoverage = formData.terrorismCoverage; // Fixed naming
    const eodAmount = formData.eodAmount || '0';

    // Passenger accident covers
    const passengerCount = parseInt(formData.unnamedPassenger) || 0;
    const driverCount = parseInt(formData.unnamedDriver) || 0;
    const helperCount = parseInt(formData.unnamedHelper) || 0;
    const conductorCount = parseInt(formData.unnamedConductor) || 0;

    if (selectedVehicleType === 'motorcycle') {
        const isGovernment = formData.isGovernmentVehicle || false;
        const engineCC = parseInt(formData.cubicCapacity) || 0;

        // Base rate: 1.0% for govt, 1.5% for regular
        const baseRate = isGovernment ? 0.01 : 0.015;
        basePremium = sumInsured * baseRate;
        detailedBreakdown.basePremium = basePremium;
        detailedBreakdown.baseRate = baseRate * 100 + '%';

        // Age loading on base premium only
        let ageLoading = 0;
        let ageLoadingPercent = 0;
        if (age > 10) {
            ageLoadingPercent = 25;
            ageLoading = basePremium * 0.25;
        } else if (age > 5) {
            ageLoadingPercent = 15;
            ageLoading = basePremium * 0.15;
        }
        basePremium += ageLoading;
        detailedBreakdown.ageLoading = ageLoading;
        detailedBreakdown.ageLoadingPercent = ageLoadingPercent + '%';
        detailedBreakdown.afterAgeLoading = basePremium;

        // Third Party premium based on CC and government status
        if (isGovernment) {
            tpPremium = engineCC <= 150 ? 1250 : 1500;
        } else {
            if (engineCC <= 150) {
                tpPremium = 1500;
            } else if (engineCC <= 250) {
                tpPremium = 1700;
            } else {
                tpPremium = 1900;
            }
        }
        detailedBreakdown.tpBase = tpPremium;

        // RSD, MD & Terrorism premium
       rsmdst = formData.terrorismCoverage ? 550 : 0;
        detailedBreakdown.rsmdstBreakdown = {
            vehicle: 300, // 0.15% of sum insured
            driver: 125,  // 0.025% of 500000
            passenger: 125 // 0.025% of 500000
        };
    } 
    // Other vehicle types remain the same
    else if (selectedVehicleType === 'private') {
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

    // EOD Calculation
    let eodDeduction = 0;
    let eodPercentage = 0;
    
    if (selectedVehicleType === 'motorcycle') {
        // Map EOD dropdown values to percentages for motorcycles
        const eodPercentageMap = {
            '0': 0,    // 0% deduction
            '500': 10,  // 10% deduction
            '1000': 15, // 15% deduction
            '2000': 20  // 20% deduction
        };
        
        eodPercentage = eodPercentageMap[eodAmount] || 0;
        eodDeduction = basePremium * (eodPercentage / 100);
        detailedBreakdown.eodPercentage = eodPercentage + '%';
        detailedBreakdown.eodDeduction = eodDeduction;
    } 
    else {
        const eodPercentageMap = {
            private: 25,
            taxi: 15,
            goods: 25,
            tractor: 25,
            passenger: 10,
            tempo: 10,
            electric: 0,
            electric_moto: 20,
        };
        
        eodPercentage = eodPercentageMap[selectedVehicleType] || 0;
        eodDeduction = basePremium * (eodPercentage / 100);
    }

    // Compulsory excess - NO compulsory excess for motorcycles
    let compulsoryExcess = 0;
    if (["private", "taxi", "electric"].includes(selectedVehicleType)) {
        compulsoryExcess = age <= 5 ? 1000 : age <= 10 ? 2000 : 3000;
    } else if (["goods", "tractor", "passenger", "tempo"].includes(selectedVehicleType)) {
        compulsoryExcess = age <= 5 ? 2000 : age <= 10 ? 4000 : 6000;
    }

    // Calculate normal premium with deductions
    let normalPremium = basePremium - eodDeduction - compulsoryExcess;
    detailedBreakdown.afterEod = normalPremium;
    
    // Apply No Claim Discount
    const ncdDeduction = normalPremium * (ncd / 100);
    normalPremium = normalPremium - ncdDeduction;
    detailedBreakdown.ncdDeduction = ncdDeduction;
    detailedBreakdown.ncdPercentage = ncd + '%';
    detailedBreakdown.afterNcd = normalPremium;
    
    // Apply Direct Business discount (2.5%)
    let directDiscount = 0;
    if (directBusiness) {
        directDiscount = normalPremium * 0.025;
        normalPremium -= directDiscount;
        detailedBreakdown.directDiscount = directDiscount;
    }
    
    detailedBreakdown.finalNormalPremium = normalPremium;

    // Apply NCD to third party premium
    const tpNcdDeduction = tpPremium * (ncd / 100);
    tpPremium = tpPremium - tpNcdDeduction;
    detailedBreakdown.tpAfterNcd = tpPremium;

    // Calculate totals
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
        // Detailed breakdown for display
        detailedBreakdown: {
            ...detailedBreakdown,
            terrorismCoverage: terrorismCoverage,
            sumInsured: sumInsured,
            age: age,
            ncd: ncd,
            directBusiness: directBusiness,
            vehicleType: selectedVehicleType,
            isRsmdst :rsmdst
        }
    };
};