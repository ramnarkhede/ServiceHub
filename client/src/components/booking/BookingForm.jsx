import { useState } from "react";
import { useDispatch } from "react-redux";
import { bookService } from "../../features/booking/bookingThunk";

export default function BookingForm({ serviceId }) {
  const dispatch = useDispatch();

  const [booking, setBooking] = useState({
    bookingDate: "",
    bookingTime: "",
  });

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(
      bookService({
        service: serviceId,
        ...booking,
      })
    );
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white shadow rounded-xl p-6"
    >
      <h2 className="text-2xl font-bold mb-5">
        Book Service
      </h2>

      <input
        type="date"
        className="border p-3 w-full mb-4"
        onChange={(e) =>
          setBooking({
            ...booking,
            bookingDate: e.target.value,
          })
        }
      />

      <input
        type="time"
        className="border p-3 w-full mb-4"
        onChange={(e) =>
          setBooking({
            ...booking,
            bookingTime: e.target.value,
          })
        }
      />

      <button className="bg-blue-700 text-white px-6 py-3 rounded">
        Confirm Booking
      </button>
    </form>
  );
}