import React from "react";
import EventDetails from "./EventDetails";
import BookingForm from "./BookingForm";
import BookingList from "./BookingList";
import "./App.css";

function App() {
    return ( <
        div className = "App" >
        <
        h1 > Ticket Booking System < /h1> <
        EventDetails / >
        <
        BookingForm / >
        <
        BookingList / >
        <
        /div>
    );
}

export default App;