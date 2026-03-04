document.getElementById("contactForm").addEventListener("submit",function(e){
    e.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
    this.reset();
});
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let message=document.getElementById("message").value;
if(name==="" || email===""){
    alert("Please fill in all required fields.");
    return;
}
document.getElementById("successMessage").innerHTML="Message sent successfully!";