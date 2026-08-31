import { BrowserRouter, Routes, Route } from "react-router-dom";

import EventList from "./pages/EventList";
import CreateEvent from "./pages/CreateEvent";
import EditEvent from "./pages/EditEvent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventList />} />

        <Route
          path="/events/create"
          element={<CreateEvent />}
        />

        <Route
          path="/events/edit/:id"
          element={<EditEvent />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;