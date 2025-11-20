let browsername="firefox"
let runtype=""
function launchbrowser()
{
    if (browsername==="Chrome") {
        console.log(browsername);
            } else {
        console.log("its not correct browser");
        }
}
launchbrowser()
function runtest()
{
    switch (runtype) {
        case "sanity":
            console.log("sanity");            
            break;
        case "regression":
            console.log("regression");
            break;
        default:
            console.log("smoke");
            break;
    }
}
runtest()
