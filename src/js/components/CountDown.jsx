import React, { useState, useEffect, useRef } from "react";
import SecondsCounter from "./SecondsCounter.jsx";

const Countdown = () => {
  const [inputStart, setInputStart] = useState(60);
  const [inputAlert, setInputAlert] = useState(10);
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          const next = prev - 1;

          if (next === Number(inputAlert)) {
            window.alert(`Has llegado al tiempo ${inputAlert} segundos`);
          }

          if (next <= 0) {
            clearInterval(intervalRef.current);
            setRunning(false);
            return 0;
          }

          return next;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [running, inputAlert]);

  const handleStart = () => {
    if (timeLeft > 0) {
      setRunning(true);
    }
  };

  const handleStop = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const handleReset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setTimeLeft(Number(inputStart));
  };

  const handleApplyStart = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setTimeLeft(Number(inputStart));
  };

  return (
    <div className="container mt-4 text-center">
      <h2>Cuenta regresiva</h2>

      <div className="row justify-content-center mt-3">
        <div className="col-12 col-md-6">
          <div className="mb-2">
            <label className="form-label">Tiempo inicial (segundos):</label>
            <input
              type="number"
              className="form-control"
              value={inputStart}
              onChange={(e) => setInputStart(Number(e.target.value))}
            />
            <button className="btn btn-primary mt-2" onClick={handleApplyStart}>
              Aplicar
            </button>
          </div>

          <div className="mb-3">
            <label className="form-label">Alerta al llegar a (segundos):</label>
            <input
              type="number"
              className="form-control"
              value={inputAlert}
              onChange={(e) => setInputAlert(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      <SecondsCounter seconds={timeLeft} />

      <div className="mt-4">
        <button className="btn btn-success mx-1" onClick={handleStart}>
          Iniciar / Reanudar
        </button>
        <button className="btn btn-warning mx-1" onClick={handleStop}>
          Parar
        </button>
        <button className="btn btn-danger mx-1" onClick={handleReset}>
          Reiniciar
        </button>
      </div>
    </div>
  );
};

export default Countdown;
