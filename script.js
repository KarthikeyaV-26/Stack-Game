window.focus();

let camera, scene, renderer;
let world;
let lastTime;
let stack;
let overhangs;

const boxHeight = 1;
const originalBoxSize = 3;

let autopilot;
let gameEnded;
let robotPrecision;
const scoreElement =
    document.getElementById("score");
const instructionsElement =
    document.getElementById("instructions");
const resultsElement =
    document.getElementById("results");

init();

function setRobotPrecision() {
    robotPrecision = Math.random() * 1 -
        0.5;
}

function init() {
    autopilot = true;
    gameEnded = false;
    lastTime = 0;
    stack = [];
    overhangs = [];
    setRobotPrecision();
}

world = new CANNON.World();
world.gravity.set(0, -10, 0);
world.broadphase = new
    CANNON.NaiveBroadphase();
world.solver.iterations = 40;
