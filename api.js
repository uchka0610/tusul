const express = require("express");
const app = express();

const PORT = 8000;

app.use(express.json());


// AUTH

// admin login
app.post("/admin/login", (req, res) => {
const { phone, password } = req.body;

res.send({
message: "Admin login success",
phone
});
});

// admin register
app.post("/admin/register", (req, res) => {
const { name, phone, password } = req.body;

res.send({
message: "Admin registered",
name,
phone
});
});


// ADMIN POST

// pc seat create
app.post("/admin/createSeat", (req, res) => {
const { seat_number, type, price } = req.body;

res.send({
message: "Seat created",
seat_number
});
});

// pc seat type
app.post("/admin/createSeatType", (req, res) => {
const { type_name, description, price } = req.body;

res.send({
message: "Seat type created",
type_name
});
});

// booking approve
app.post("/admin/approveBooking", (req, res) => {
const { booking_id } = req.body;

res.send({
message: "Booking approved",
booking_id
});
});


// USER POST

// create booking
app.post("/booking", (req, res) => {
const { phone, seat_id, date, time, duration } = req.body;

res.send({
message: "Booking request sent",
phone
});
});


// ADMIN GET


// pc seats
app.get("/admin/seats", (req, res) => {
res.send({
message: "All seats"
});
});

// pc seat types
app.get("/admin/seatTypes", (req, res) => {
res.send({
message: "All seat types"
});
});

// booking requests
app.get("/admin/bookingRequests", (req, res) => {
res.send({
message: "All booking requests"
});
});


// USER GET

// all pcs
app.get("/pcs", (req, res) => {
res.send({
message: "All PCs"
});
});

// pc seats
app.get("/pcs/:id/seats", (req, res) => {
const pc_id = req.params.id;

res.send({
message: "Seats of this PC",
pc_id
});
});

// pc types
app.get("/pcs/:id/types", (req, res) => {
const pc_id = req.params.id;

res.send({
message: "Seat types",
pc_id
});
});

// pc info
app.get("/pcs/:id/info", (req, res) => {
const pc_id = req.params.id;

res.send({
message: "PC info",
pc_id
});
});


app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});