<?php

include( 'include.php' );

if ( isset( $_GET['c'] )) { $c = $_GET['c'];  } else { $c = ''; };
?>
<!DOCTYPE html>
<html>
  <head>
  <meta charset="utf-8">
  <title>TM7 Deliver address</title>
    <link rel="shortcut icon" href="../favicon.ico?v=2" />
    <meta name="msapplication-TileColor" content="#ffffff">
    <meta name="theme-color" content="#009a3b">
    <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
    <meta http-equiv="Pragma" content="no-cache">
    <meta http-equiv="Expires" content="0">

    <meta name="viewport" content="width=device-width, initial-scale=1.0" charset="utf-8">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
    <meta http-equiv="X-UA-Compatible" content="IE=edge"/>

    <script type="text/javascript" src="codebase/suite.js"></script>
    <link rel="stylesheet" href="codebase/suite.css">
    <link rel="stylesheet" href="css/TM7preSA.css?t=2.0">
    <link href="css/materialdesignicons.min.css" media="all" rel="stylesheet" type="text/css" /> 

    <script>

    </script>

  </head>
  <body class="page-photo">

    <header class="primary-header">
      <div class="primary-header__content">
        <div class="TMOD_image">
          <img src="images/Vorwerk_TMOD_s.png" class="TMOD_logo" alt="Thermomix Vorwerk" onclick="website();">
          <img src="images/cookmate.jpg" class="Cookmate_logo" alt="Cookmate">
        </div>
      </div>
    </header>
    <main class="primary-body">
        <div class="wrapper_form form-container" id="layout">
          <img class="hero" src="images/TM7_addr.jpg" alt="Delivery address">
          <p class="kicker">Delivery</p>
          <h1 class="pre_order">Confirm your address</h1>
          <div class="layout_body" id="workplace"></div>
        </div>
        <p class="footer_text" id="footer" onclick="canPolicy();">Cancelation Policy</p>
    </main>

    <script>
      function website() {
        window.location.href = "https://southafrica.vorwerk-thermomix.com/";
      }
      var custForm, cbProvice, cbAdvisor;
      var uni = '<?php echo $c; ?>';


    var f_general = {
        css: "bg-promo",
        align: "start",
        rows: [
            {
            name: "fsAddress",
            type: "fieldset",
            label: "Deliver address confirmation",        
            rows:[
                { type: "input", name: "id", label: "Id", labelWidth: "50px", labelPosition: "left", hidden: true, readOnly: true },
                { type: "input", name: "cusFullname",  label: "Name", labelPosition: "left", labelWidth: "45px", width: "380px",  placeholder: "fullname", readOnly: false },
                {
                align: "start", 
                    cols: [
                        { id: "cusStreet", name: "cusStreet", type: "input", label: "Street", labelWidth: "45px", width: "380px",  placeholder: "address", labelPosition: "left", maxlength: "200", gravity: "false", readOnly: false }
                    ]
                },
                {
                align: "start", 
                    cols: [
                        { id: "cusArea", name: "cusArea", type: "input", label: "Area", labelWidth: "45px", width: "350px",  placeholder: "area", labelPosition: "left", maxlength: "200", gravity: "false", readOnly: false }
                    ]
                },
                {      
                align: "start", 
                    cols: [
                        { id: "cusCity", name: "cusCity", type: "input", label: "City", labelWidth: "45px", width: "230px",  placeholder: "city", labelPosition: "left", maxlength: "50", gravity: "false", readOnly: false 
                        },
                        { id: "cusPostalcode", name: "cusPostalcode", type: "input", label: "P.Code", labelWidth: "60px", width: "150px",  labelPosition: "left", maxlength: "5", gravity: "false", readOnly: false 
                        }
                    ]
                },
                {      
                align: "start", 
                    cols: [
                        {
                        align: "start", 
                            cols: [
                                { id: "cusProvince", name: "cusProvince", type: "combo", label: "Province", labelWidth: "45px", width: "280px",  placeholder: "province", labelPosition: "left", maxlength: "20", gravity: "false", readOnly: false }
                            ]
                        },
                    ]
                },
                {
                align: "start", 
                    cols: [
                        { id: "cusPhone", name: "cusPhone", type: "input", label: "Phone", labelWidth: "45px", width: "250px",  placeholder: "phone number", labelPosition: "left", maxlength: "200", gravity: "false", readOnly: false }
                    ]
                },
                {
                align: "start", 
                    cols: [
                        { id: "cusNotes", name: "cusNotes", type: "textarea", label: "Notes", labelWidth: "70px", labelPosition: "top", gravity: "false", readOnly: false }
                    ]
                },
                ]
            },
            {
                align: "end",
                cols: [
                    { type: "button", name: "send", view: "flat", text: "Send", submit: true, },
                ]
            }
        ]
    };
    generalForm = new dhx.Form("workplace", f_general);
    cbProvice = generalForm.getItem("cusProvince").getWidget();
    cbProvice.data.load("commonQy.php?t=prov").then(function(){ 
        dhx.ajax.get("po_order.php?t=uni&u="+uni).then(function (data) {
            console.log(data);
            var obj = JSON.parse(data);
            generalForm.setValue(obj);
            cbProvice.setValue(obj.cusProvince);
        }).catch(function (err) {
            console.log(err);
        });
    });

    generalForm.events.on("click", function(name,e){
        console.log(name+" "+e);
        if ( name == 'send' ) {
            const config = {
                header: "Deliver address confirmation ",
                text: "Confirm deliver address?",
                buttons: ["no", "yes"],
                buttonsAlignment: "center"
            };     
            dhx.confirm(config).then(function(answer){
                if (answer) {
//                    const popup = new dhx.Popup({
//                        css: "dhx_widget--border-shadow"
//                    });
//                    popup.attachHTML("<div style='padding: 10px; text-align: center; background-color: #009a3b; color: #ffffff;'>Processing ...<br/>Please wait, we are sending you the confirmation e-mail</div>");
//                    const config = {
//                        centering: true,
//                        mode: "top",
//                        indent: 20
//                    };
//                    const targetNode = document.getElementById("footer");
//                    popup.show(targetNode);
                    generalForm.getItem("send").disable();
                    const sent = generalForm.send("po_order.php?t=addr", "POST").then(function(data){
//                            message = JSON.parse(data);
//                        console.log(data);
                        window.location.href = "po_addr_thanks.php";
                    });
                };
            });         
        };
    });

    function canPolicy() {
        const windowHTML = "<p>Refund and Cancellation Policy<br><br>Customers may cancel a pre-order or promotional reservation before delivery by sending written notice to customercare@cookmate.co.za.<br><br>Reservation deposits are refundable less a 10 % administration fee, as provided in Clauses 1.7 and 4.3 of the Cookmate Customer Sales Contract – Thermomix TM7 (2025).<br><br>If an order is cancelled before delivery, the payment remains a deposit and VAT is not yet payable.<br>Once delivery occurs and a Tax Invoice is issued, the sale is final, and the payment becomes non-refundable except where required under the Consumer Protection Act for defective goods.<br><br>VAT is declared and a Tax Invoice generated only upon delivery, and product warranty and registration begin on the delivery date.</p>";
        const dhxWindow = new dhx.Window({
            width: 540,
            height: 520,
            title: "Cancelation Policy",
            modal: true
        })
        dhxWindow.attachHTML(windowHTML);
        dhxWindow.show();
    }
 
    function fuzzySearch(item, target) {
        const source = item.value.toLowerCase();
        target = target.toLowerCase();
        const sourceLen = source.length;
        const targetLen = target.length;
        if (targetLen > sourceLen) {
            return false;
        }
        let sourceIndex = 0;
        let targetIndex = 0;
        while (sourceIndex < sourceLen && targetIndex < targetLen) {
            if (source[sourceIndex] === target[targetIndex]) {
                targetIndex++;
            }
            sourceIndex++;
        }
        return targetIndex === targetLen;
    };

    </script>


  </body>
</html>