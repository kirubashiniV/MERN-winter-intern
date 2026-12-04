
import {Outlet} from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DashboardLayout() {
    return(
        <div>
            <header>
                <h1> Student workspace</h1>
            </header>
            <Navbar />
            <main>
                <Outlet />
            </main>
        </div>
    );
    }
    export default DashboardLayout;