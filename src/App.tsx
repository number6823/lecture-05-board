import { BrowserRouter, Route, Routes } from "react-router";
import Detail from "./routes/Detail.tsx";
import Home from "./routes/Home.tsx";

function APP() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<Home />} />
                <Route path={"/:id"} element={<Detail />} />
            </Routes>
        </BrowserRouter>
    );
}

export default APP;
