// VehicleTypeSelector.jsx
import React from 'react';

const vehicleTypes = [
    { id: 'motorcycle', label: 'Motorcycle', icon: 'fa fa-motorcycle' },
    { id: 'private', label: 'Private Vehicle', icon: 'bi-car-front' },
    { id: 'taxi', label: 'Taxi', icon: 'bi-taxi-front' },
    { id: 'goods', label: 'Goods Carrying', icon: 'bi-truck' },
    { id: 'tractor', label: 'Tractor & Power Trailer', icon: 'fas fa-tractor' },
    { id: 'passenger', label: 'Passenger Carrying', icon: 'bi-bus-front' },
    { id: 'tempo', label: 'Tempo', icon: 'fa fa-bus' },
    { id: 'electric', label: 'Electric Vehicle', icon: 'bi-car-front' },
    { id: 'electric_moto', label: 'Electric Motorcycle', icon: 'fa fa-motorcycle' },
];

const VehicleTypeSelector = ({ selected, onSelect }) => {
    return (
        <div className="bg-white p-4 rounded-3 shadow-sm h-100">
            <h5 className="fw-bold text-uppercase mb-4">Calculate</h5>
            <h6 className="text-muted mb-3">Vehicle Insurance</h6>
            <div className="d-grid gap-2">
                {vehicleTypes.map((v) => (
                    <button
                        key={v.id}
                        className={`btn d-flex align-items-center justify-content-start py-2 px-3 rounded-2 ${
                            selected === v.id ? 'btn-warning text-dark fw-bold' : 'btn-outline-warning text-dark'
                        }`}
                        onClick={() => onSelect(v.id)}
                    >
                        <i className={`${v.icon} me-2 fs-5`}></i>
                        <span>{v.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default VehicleTypeSelector;