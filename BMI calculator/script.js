const form = document.querySelector("form");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const result = document.querySelector("#result");

    if(height == "" || height < 0 || isNaN(height)){
        result.innerHTML = "please enter a valid height";
    }
    else if(weight == "" || weight < 0 || isNaN(weight)){
        result.innerHTML = "please enter a valid weight";
    }
    else{
        const bmi = (weight/((height*height)/10000)).toFixed(2);

        if(bmi < 18.6){
            result.innerHTML = `Result = ${bmi} Under Weight`
        }

        else if(bmi >= 18.6 && bmi <= 24.9){
            result.innerHTML = `Result = ${bmi} Normal Weight`
        }

        else{
            result.innerHTML = `Result = ${bmi} Over Weight`
        }
        

    }
});