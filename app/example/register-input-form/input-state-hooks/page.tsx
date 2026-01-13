"use client";
import { useState, ChangeEvent } from "react";
import { useRegisterForm } from "./hooks/use-register-form";

export default function Page() {
    
    const {username, handleUsernameChange, handleSubmit, password, setPassword} = useRegisterForm();

    return (
        <div>
            <form onSubmit={handleSubmit} className="mx-auto max-w-md border p-4">
                <div className="m-2">
                    <label className="text-white">Username</label>
                     <input type="text" value={username} onChange={handleUsernameChange} 
                        className="w-full border p-2 rounded" />
                </div>
                <div className="m-2">
                    <label className="text-white">Password</label>
                    <input type="password" value={password} 
                        onChange={ (e) => setPassword(e.target.value) }  // inline handler
                        className="w-full border p-2 rounded" />
                </div>
                <button type="submit" className="m-2 w-full bg-blue-500 text-white p-2 rounded">
                    Submit
                </button>
            </form>
        </div>
    );
}