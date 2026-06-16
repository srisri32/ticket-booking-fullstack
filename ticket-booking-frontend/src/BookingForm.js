import React, { useState } from "react";

function BookingForm() {
    const [name, setName] = useState("");
    const [dept, setDept] = useState("");
    const [tickets, setTickets] = useState(1);

    const handleSubmit = async(e) => {
        e.preventDefault();
        await fetch("http://localhost:5000/book", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, dept, tickets }),
        });
        setName("");
        setDept("");
        setTickets(1);
        alert("Booking submitted successfully!");
    };

    return ( <
        form onSubmit = { handleSubmit } >
        <
        h2 className = "form-heading" > Book Your Ticket < /h2> <
        label > Name < /label> <
        input value = { name }
        onChange = {
            (e) => setName(e.target.value) }
        required / >

        <
        label > Department < /label> <
        input value = { dept }
        onChange = {
            (e) => setDept(e.target.value) }
        required / >

        <
        label > Tickets < /label> <
        input type = "number"
        value = { tickets }
        onChange = {
            (e) => setTickets(e.target.value) }
        min = "1"
        required /
        >

        <
        button type = "submit" > Book Ticket < /button> <
        /form>
    );
}

export default BookingForm;