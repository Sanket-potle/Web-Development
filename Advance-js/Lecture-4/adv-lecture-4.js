//1. Encapsulation
class AMT {
    #balance = 0; //private field
    deposite(amount) {
        this.#balance += amount;
        console.log(`Deposited: ${amount}`);
    }
    getbalance() {
        console.log("amount", this.#balance);
    }
}

const data = new AMT();
data.deposite(2000);
data.deposite(6000);
data.getbalance();


//2. Abstraction

class ATM {
    #balance = 3000;
    #pin = 8987

    withdraw(amount, pin) {
        //    console.log('pinCode', pin)
        if (pin !== this.#pin) {
            //  console.log("pinnnnnnnnnnn", this.#pin)
            console.log("Incorrect Pin")
            return;
        }
        if (amount > this.#balance) {
            console.log("Insaficent Balance")
            return
        }

        this.#balanceCheck(),
            this.#deductMoney(amount)
    }
    #pinverified() {
        console.log("pinVerfied");
    }
    #balanceCheck() {
        console.log("Balance Check")
    }
    #deductMoney(amount) {
        console.log("Deduct the Money", amount)
    }
}
const getData = new ATM()



// console.log('password', password)
function ans() {
    const pincode = Number(document.getElementById('pin').value)
    const damount = Number(document.getElementById('amount').value)
    // console.log('pincode', pincode)
    getData.withdraw(damount, pincode)
}


//3. Inheritance
class inheri extends ATM {
    depositr() {
        console.log("Test")
    }
}
const inher = new inheri()
inher.withdraw(456458, 8987)

// 4. Polymorphism 
class payment {
    pay(amount) {
        console.log(`amount`, amount);
    }
}

class upipayment extends payment {
    pay(amount) {
        console.log("Paid Via Google Pay", amount);
    }
}

class DebitCard extends payment {
    pay(amount) {
        console.log("Paid Via Debit Card", amount);
    }
}

class CreditCard extends payment {
    pay(amount) {
        console.log("Paid Via Credit Card", amount);
    }
}

const upi = new upipayment();
const dcard = new DebitCard();


upi.pay(565656);
dcard.pay(34675);

// Call Back Function
// btn.addEventListener("Click", ()=>{
//     console.log("Hello")
// })

function hello() {
    console.log("Hello Everyone");
}

function by() {
    console.log("Bye")
}

function getDataa(callback) {
    console.log("Fetch the Data");
    callback();
}

getDataa(hello);
getDataa(by);
