exports.mountRoutes = (app) => {
    const express = require('express');
    const itemsRoutes = require('./items-route');
    const authRoutes = require('./auth-routes');
    
    // Map All Routes And Middleware
    app.use("/item", itemsRoutes);
    app.use("/auth", authRoutes);
}