function changeMerch() {
    var merch = document.getElementById("items").value;

    switch (merch) {
        case "kITSune Shirt":
            document.getElementById("colorSection").style.display = "block";
            document.getElementById("versionSection").style.display = "none";

            document.getElementById("size").innerHTML = `
                <option value="Extra Small">XS - ₱350.00</option>
                <option value="Small">S - ₱350.00</option>
                <option value="Medium">M - ₱350.00</option>
                <option value="Large">L - ₱350.00</option>
                <option value="Extra Large">XL - ₱350.00</option>
                <option value="2X Large">2XL - ₱370.00</option>
                <option value="3X Large">3XL - ₱370.00</option>
                <option value="5X Large">5XL - ₱370.00</option>
            `;
            document.getElementById("shirtImage").src = "/img/White_ITS_Shirt.png";
            updateShirtImage();
            break;
        case "Tote Bag":
            document.getElementById("colorSection").style.display = "none";
            document.getElementById("versionSection").style.display = "block";

            document.getElementById("sizeLabel").innerText = "Select Type:";
            document.getElementById("size").innerHTML = `
                <option value="No Zipper">W/o Zipper - ₱120.00</option>
                <option value="Zipper">W/ Zipper - ₱130.00</option>
                
            `;
            document.getElementById("ToteImage").src = "img/ToteBagV1.png";
            updateToteImage();
            break;
        default:
            document.getElementById("colorSection").style.display = "none";
            document.getElementById("versionSection").style.display = "none";
            break;
    }
};
function updateShirtImage() {
    var color = document.getElementById("color").value;
    var shirtImage = document.getElementById("shirtImage");
  
    switch (color ) {
      case "Black":
        shirtImage.src = "/img/Black_IT_Shirt.png";
        break;
      case "White":
        shirtImage.src = "/img/White_ITS_Shirt.png";
        break;
      default:
        break;
    }
  }
    
  document.getElementById("color").addEventListener("change", updateShirtImage);

  function updateToteImage() {
    var version = document.getElementById("version").value;
    var toteImage = document.getElementById("ToteImage");
  
    switch (version) {
      case "Version 1":
        toteImage.src = "/img/ToteBagV1.png";
        break;
      case "Version 2":
        toteImage.src = "/img/ToteBagV2.png";
        break;
      default:
        break;
    }
  }
    
  document.getElementById("version").addEventListener("change", updateToteImage);

    function addToCart() {
    var merch = document.getElementById("items").value;
    var size = document.getElementById("size").value;

    var cost;
    switch (merch) {
        case "kITSune Shirt":
            switch (size) {
                case "Extra Small":
                case "Small":
                case "Medium":
                case "Large":
                case "Extra Large":
                    cost = 350.0;
                    break;
                case "2X Large":
                case "3X Large":
                case "5X Large":
                    cost = 370.0;
                    break;
            }
            break;
            
            case "Tote Bag":
              
                 switch (size) {
                 case "Zipper":
                cost = 130.0;
                break;
                case "No Zipper":
                cost = 120.0;
                break;
                        }
                break;
    }

    var selectedOption;
    if (merch === "kITSune Shirt") {
        selectedOption = document.getElementById("color").value;
        alert("Selected Merchandise: " + merch +
        "\nSelected Option: " + selectedOption +
        "\nSize: " + size +
        "\nCost: ₱" + cost.toFixed(2)
    );
    } else if (merch === "Tote Bag") {
        selectedOption = document.getElementById("version").value;
        alert("Selected Merchandise: " + merch +
        "\nSelected Option: " + selectedOption +
        "\nType: " + size +
        "\nCost: ₱" + cost.toFixed(2)
    );
    }

    

};
