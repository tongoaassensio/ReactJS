
function list (){

    const fruits =  [ "apple", "ornage" ,"banana" , "Coconut" , "Pinapple" ];

    const listItems  = fruits.map(fruits => <li>{fruits}</li>);
    return (<ol>{listItems}</ol>)
}
export default list;