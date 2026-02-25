import Alert from "../components/alert";

export default function(){

return(
<>
<Alert 
  variant="success"
  title="Saved Successfully"
  msg="Your data has been saved."
/>

<Alert 
  variant="danger"
  title="Your data will be deleted"
  msg="Please save your data if you want to keep."
/>

<Alert 
  msg="Default Alert with a message"
/>


</>


)


}