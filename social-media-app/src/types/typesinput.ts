export default function getAge(value : string){
   
                  const birtdate = new Date(value);
                  const today = new Date();

                  let age = today.getFullYear() - birtdate.getFullYear();

                  if (
                    today.getMonth() < birtdate.getMonth() ||
                    (today.getMonth() == birtdate.getMonth() &&
                      today.getDate() < birtdate.getDate())
                  ) {
                    age--;
                  }
                return age ;
}