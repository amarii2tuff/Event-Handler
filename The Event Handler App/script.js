document.getElementById('myButton').addEventListener('mouseover', function() { //Research the mouseover event and replace it within the .addEventListener method
    image = document.createElement('img');
    image.style.width = '150px';
    image.style.height = 'auto';
    image.src = 'https://media.newyorker.com/photos/590978241c7a8e33fb38fb1d/master/w_2240,c_limit/Crouch-Duncan.jpg';    
    document.body.appendChild(image);

});