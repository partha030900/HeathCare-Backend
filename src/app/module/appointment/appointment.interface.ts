
export interface IBookAppointmentPayload {
    scheduleId: string;
}
export interface IPayAppointmentPayload {
    appointmentId: string;
}
export interface ICancelAppointmentPayload {
    appointmentId: string;
}

export interface IUpdateAppointmentStatusPayload {
    status: "ONGOING" | "COMPLETED";  //Single pipe (|) — Union type.In TypeScript, | is used to define a Union Type.It means a variable can hold one of several specified types.
    // status: AppointmentStatus
}


// Double pipe (||) — Logical OR
// || is a JavaScript logical operator.
//It checks whether at least one condition is truthy.