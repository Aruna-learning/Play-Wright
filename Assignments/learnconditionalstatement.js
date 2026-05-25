//Create and call two JavaScript functions: `launchBrowser`  and `runTests` 
// with `if-else` for browser launch messages, and `switch` for test type messages.

let browsername = "Chrome" 

function launchBrowser(browsername){
    if (!browsername == "Chrome" || !browsername == "chrome" || !browsername == "CHROME") 
        {
        console.log("Launch Chrome Browser")
        }
    else console.log("It is not recommended chrome browser to be launched")
}
launchBrowser(browsername)

let browser = "Chrome" 

function Lbrowser(browser){
    if (browser == "Chrome" || browser == "chrome" || browser == "CHROME") 
        {
        console.log("Launch Chrome Browser")
        }
    else console.log("It is not recommended chrome browser to be launched")
}
Lbrowser(browsername)

//SwitchCase Program

let runTests="Regression"
switch (runTests)
{
    case "Regression":
        console.log("Regression test is executed")
        break;
    case "Sanity":
        console.log("Sanity Test is executed")
        break;
    case "Smoke":
        console.log("Smoke Test is executed")
        break;
    default:
        console.log("No test is performed")
        break;
}

let runTests1="Adhoc"
switch (runTests1)
{
    case "Regression":
        console.log("Regression test is executed")
        break;
    case "Sanity":
        console.log("Sanity Test is executed")
        break;
    case "Smoke":
        console.log("Smoke Test is executed")
        break;
    default:
        console.log("No test is performed")
        break;
}
