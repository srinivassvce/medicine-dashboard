import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("login", "routes/login.tsx"),
    route("signup", "routes/signup.tsx"),
    route("medicines/add", "routes/medicines/addMedicine.tsx"),
    route("medicines", "routes/medicines.tsx", [
        route(":id", "routes/medicines/editMedicine.tsx"),
    ]),
    route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
