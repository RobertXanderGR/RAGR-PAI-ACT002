const fs = require('fs');
const path = require('path');

const taskFile = path.join(__dirname, '../data/tasks.txt');

const readTasks = () => {
    try {
        if (!fs.existsSync(taskFile)) {
            return [];
        }
        const data = fs.readFileSync(taskFile, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const saveTasks = (tasks) => {
    fs.writeFileSync(taskFile, JSON.stringify(tasks, null, 2));
};

exports.createTask = (req, res) => {
    const newTask = {
        id: Date.now().toString(),
        title: req.body.title,
        completed: false
    }
    const tasks = readTasks();
    tasks.push(newTask);
    saveTasks(tasks);
    res.json(newTask);
};

exports.getAllTasks = (req, res) => {
    const tasks = readTasks();
    res.json(tasks);
};

exports.deleteTask = (req, res) => {
    let tasks = readTasks();
    const id = req.params.id;
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
    res.json({ message: 'Tarea eliminada con éxito, no ha quedadó registro de esta tarea y se ha eliminado de la faz de la tierra' });
};

exports.updateTask = (req, res) => {
    let tasks = readTasks();
    const taskId = req.params.id;
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex !== -1) {
        const updatedTask = {
            ...tasks[taskIndex],
            title: req.body.title !== undefined ? req.body.title : tasks[taskIndex].title,
            completed: req.body.completed !== undefined ? req.body.completed : tasks[taskIndex].completed
        };

        tasks[taskIndex] = updatedTask;
        saveTasks(tasks);
        res.json({ message: 'Los datos se han actualizado correctamente', task: updatedTask });
    } else {
        res.status(404).json({ message: 'Esa tarea no existe' });
    }
};