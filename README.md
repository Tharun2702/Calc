# Ex.06 Design of a Standard Calculator
## Date:06/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```

<html>
    <head>
        <title>Simple calculator</title>
        <link rel="stylesheet" href="style.css">
        <script src="Myscript.js"></script>
    </head>
    <body>
        <h1>Tharun calculator</h1>
        <h2>RefNo:26016280</no:26016280></h2>
        <div class="container">

    <input type="text" id="display" disabled>

    <div class="parent">

        <div class="child">
            <button onclick="clearDisplay()">AC</button>
            <button onclick="append('1')">1</button>
            <button onclick="append('2')">2</button>
            <button onclick="append('3')">3</button>
        </div>

        <div class="child">
            <button onclick="append('4')">4</button>
            <button onclick="append('5')">5</button>
            <button onclick="append('6')">6</button>
            <button onclick="append('+')">+</button>
        </div>

        <div class="child">
            <button onclick="append('7')">7</button>
            <button onclick="append('8')">8</button>
            <button onclick="append('9')">9</button>
            <button onclick="append('-')">-</button>
        </div>

        <div class="child">
            <button onclick="append('0')">0</button>
            <button onclick="append('*')">*</button>
            <button onclick="append('/')">/</button>
            <button onclick="result()">=</button>
        </div>

    </div>

</div>
    </body>
</html>

.container {
    border: 3px solid red;
    width: 250px;
    padding: 10px;
    background: linear-gradient(gold,orange);
    text-align: center;
}

#display {
    width: 90%;
    height: 40px;
}

button {
    width: 45px;
    height: 40px;
    border-radius: 50%;
    border: 2px solid silver;
    box-shadow: 2px 2px 3px black;
}

function append(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function result() {
    let x = document.getElementById("display").value;
    document.getElementById("display").value = eval(x);
}

```
## OUTPUT:
![alt text](image.png)
![alt text](image-1.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
