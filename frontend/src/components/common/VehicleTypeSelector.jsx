// src/components/common/VehicleTypeSelector.jsx
import React from 'react';

const iconMap = {
    electric_motorcycle: "fa fa-motorcycle",
    motorcycle: "fa fa-motorcycle",
    private_car: "bi-car-front",
    electric_car: "bi-car-front",
    tempo: "fa fa-bus",
    passenger_bus: "bi-bus-front",
    goods_truck: "bi-truck",
    tractor: "fas fa-tractor",
    taxi: "bi-taxi-front"
};

const vehicleTypes = [
    { id: 'motorcycle', label: 'Motorcycle' },
    { id: 'private_car', label: 'Private Car' },
    { id: 'tempo', label: 'Tempo' },
    { id: 'passenger_bus', label: 'Passenger Bus' },
    { id: 'goods_truck', label: 'Goods Truck' },
    { id: 'tractor', label: 'Tractor' },
    { id: 'taxi', label: 'Taxi' },
    { id: 'electric_motorcycle', label: 'Electric Motorcycle' },
    { id: 'electric_car', label: 'Electric Car' },
];

const VehicleTypeSelector = ({ selected, onSelect }) => {
    return (
        <div className="bg-white p-4 rounded-3 shadow-sm h-100">
            <h5 className="fw-bold text-uppercase mb-4">Calculate</h5>
            <h6 className="text-muted mb-3">Vehicle Insurance</h6>

            {/* VEHICLE TYPE BUTTONS */}
            <div className="d-grid gap-2 mb-4">
                {vehicleTypes.map((v) => (
                    <button
                        key={v.id}
                        className={`btn d-flex align-items-center justify-content-start py-2 px-3 rounded-2 ${selected === v.id
                            ? "btn-warning text-dark fw-bold"
                            : "btn-outline-warning text-dark"
                            }`}
                        onClick={() => onSelect?.(v.id)}
                    >
                        <i className={`${iconMap[v.id]} me-2 fs-5`}></i>
                        <span>{v.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default VehicleTypeSelector;