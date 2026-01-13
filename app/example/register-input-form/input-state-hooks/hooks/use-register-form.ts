import { useState, ChangeEvent } from "react";
//Custom hook for login form state management
// Group of stateful logic in a function
// "use" prefix is mandatory
export function useRegisterForm() {
    const [ username, setUsername] = useState("");
    const [ email, setEmail] = useState("");
    const [ password, setPassword] = useState("");
    const [ confirmPassword, setConfirmPassword] = useState("");

    // Hanlder function
    const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
        // e - event, target - input element, value - current input value
    }
    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
    }
    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
    }
    const handleConfirmPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
    }
    const handleSubmit = () => {
        const data = {
            username,email, password, confirmPassword
        } // further logic like API call
        alert(`Username: ${username}, Email: ${email}, Password: ${password}, ConfirmPassword: ${confirmPassword}`);
    }
    return {
        username, password, //states/variable
        setUsername, setPassword, //state update functions
        handleUsernameChange, handleSubmit //handler function
    }
    //return only what is needed outside the hook
}