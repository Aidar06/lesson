import { useState } from "react";
import './LoginStyle.scss'

export default function Login({ data, onSuccess }) {
    const [input, setInput] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = () => {
        if (input === data.password) {
            onSuccess();
        } else {
            setError("Неверный пароль");
        }
    };

    const handleChange = (e) => {
        setInput(e.target.value);
        if (error) setError("");
    };

    return (
        <div className="login">
            <h2 className="login__title">Введите пароль</h2>

            <div className="login__input-wrapper">
                <input
                    type={showPassword ? "text" : "password"}
                    value={input}
                    onChange={handleChange}
                    className="login__input"
                    placeholder="Пароль"
                />

                <button
                    type="button"
                    className="login__toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? "Скрыть" : "Показать"}
                </button>
            </div>

            <button className="login__btn" onClick={handleLogin}>
                Войти
            </button>

            {error && <p className="login__error">{error}</p>}
        </div>
    );
}