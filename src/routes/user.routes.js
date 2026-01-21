const express = require('express');
const app = express.Router();
const controller = require('../controllers/user.controller');

app.get('/',
    // #swagger.tags = ['Users']
    // #swagger.description = 'แสดงผู้ใช้ทั้งหมด'
    controller.getUser);

app.get('/:id',
    // #swagger.tags = ['Users']
    // #swagger.description = 'แสดงผู้ใช้ตามID'
    controller.getUserById);

app.post('/',
    // #swagger.tags = ['Users']
    // #swagger.description = 'สร้างผู้ใช้'
    controller.createUser);

app.put('/:id',
    // #swagger.tags = ['Users']
    // #swagger.description = 'แก้ไข้ผู้ใช้'
    controller.updateUser);

app.delete('/:id',
    // #swagger.tags = ['Users']
    // #swagger.description = 'ลบผู้ใช้'
    controller.deleteUser);

module.exports = app;