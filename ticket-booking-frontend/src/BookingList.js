import React, { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function BookingList() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/bookings")
            .then((res) => res.json())
            .then((data) => setBookings(data));
    }, []);

    return ( <
        div className = "booking-list" >
        <
        h2 className = "list-heading" > All Stored Bookings < /h2> {
            bookings.length === 0 ? ( <
                p > No bookings yet. < /p>
            ) : (
                bookings.map((b) => ( <
                    div key = { b.id }
                    className = "booking-item" >
                    <
                    p > { b.tickets }
                    ticket(s) for { b.name }({ b.dept }) <
                    /p> <
                    QRCodeCanvas value = { `${b.name}-${b.dept}-${b.tickets}` }
                    size = { 100 }
                    /> <
                    /div>
                ))
            )
        } <
        /div>
    );
}

export default BookingList;