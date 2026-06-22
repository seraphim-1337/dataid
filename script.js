const api = "https://fakestoreapi.com/products"; 

       
        const productCards = document.querySelectorAll('.product-card');

        productCards.forEach(card => {
            card.onclick = (event) => {
                
                
                if (event.target.classList.contains('btn')) {
                    event.stopPropagation();
                    console.log("Кликнули на кнопку — действие кнопки");
                    return; 
                }

                
                const productId = card.getAttribute('data-id');
                getProduct(productId);
            };
        });

        function getProduct(id) {
            if (!id) return;
            
            localStorage.setItem("productID", id);
            console.log(`ID ${id} успешно сохранен в localStorage`);
        }