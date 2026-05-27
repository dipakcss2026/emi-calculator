function calculateEMI() {

    let amount =
    document.getElementById("amount").value;

    let downpayment =
    document.getElementById("downpayment").value;

    let rate =
    document.getElementById("rate").value;

    let years =
    document.getElementById("years").value;

    if(
        amount=="" ||
        downpayment=="" ||
        rate=="" ||
        years==""
        ){
            alert("Please fill all fields.");
            return;
        }
        
        if(Number(downpayment) > Number(amount)){
            alert("Down Payment cannot exceed Total Amount.");
            return;
        }
        
        if(
        Number(amount)<0 ||
        Number(downpayment)<0 ||
        Number(rate)<0 ||
        Number(years)<0
        ){
            alert("Negative values are not allowed.");
            return;
        }

    let loanAmount =
    Number(amount) - Number(downpayment);

    let monthlyRate =
    Number(rate)/100/12;

    let months =
    Number(years)*12;

    let emi =
    loanAmount *
    (
    monthlyRate *
    Math.pow(1+monthlyRate, months)
    )
    /
    (
    Math.pow(1+monthlyRate, months)-1
    );

    let totalPayment =
emi * months;

let totalInterest =
totalPayment - loanAmount;

document.getElementById("result").innerHTML =

"Monthly EMI = ₹" + emi.toFixed(2) +

"<br><br>" +

"Total Payment = ₹" + totalPayment.toFixed(2) +

"<br><br>" +

"Total Interest = ₹" + totalInterest.toFixed(2);

}