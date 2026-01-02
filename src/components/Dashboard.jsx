import { Grid } from "@mui/material";
import AppointmentsCard from './Appointment';
import MeetingsCard from "./Meetings";
import TodoCard from "./MyToDoList";
export default function Dashboard() {
  return (
    <>
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <AppointmentsCard />
      </Grid>

      <Grid item xs={12} md={4}>
        <MeetingsCard />
      </Grid>

      <Grid item xs={12} md={4}>
        <TodoCard />
      </Grid>
    </Grid>
    </>
  );
}
