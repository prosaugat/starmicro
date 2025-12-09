import { VehicleType } from '../components/models/VehicleType';
import { MotorcycleCalculator } from '../components/calculators/calculation/MotorcycleCalculator';
import { PrivateCarCalculator } from '../components/calculators/calculation/PrivateCarCalculator';
import { TaxiCalculator } from '../components/calculators/calculation/TaxiCalculator';
import { GoodsTruckCalculator } from '../components/calculators/calculation/GoodsTruckCalculator';
import { PassengerBusCalculator } from '../components/calculators/calculation/PassengerBusCalculator';
import { TractorCalculator } from '../components/calculators/calculation/TractorCalculator';
import { TempoCalculator } from '../components/calculators/calculation/TempoCalculator';
import { ElectricMotorcycleCalculator } from '../components/calculators/calculation/ElectricMotorcycleCalculator';
import { ElectricCarCalculator } from '../components/calculators/calculation/ElectricCarCalculator';


const CALCULATORS = {
  [VehicleType.motorcycle]: MotorcycleCalculator,
  [VehicleType.private_car]: PrivateCarCalculator,
  [VehicleType.taxi]: TaxiCalculator,
  [VehicleType.goods_truck]: GoodsTruckCalculator,
  [VehicleType.passenger_bus]: PassengerBusCalculator,
  [VehicleType.tractor]: TractorCalculator,
  [VehicleType.tempo]: TempoCalculator,
  [VehicleType.electric_motorcycle]: ElectricMotorcycleCalculator,
  [VehicleType.electric_car]: ElectricCarCalculator
};

export class PremiumCalculatorService {
  calculate(vehicleType, isGovernment, params) {
    const CalculatorClass = CALCULATORS[vehicleType];
    
    if (!CalculatorClass) {
      throw new Error(`Calculator not found for vehicle type: ${vehicleType}`);
    }
    
    const calculator = new CalculatorClass(isGovernment);
    return calculator.compute(params);
  }
}