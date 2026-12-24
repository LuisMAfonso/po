<?php

include( 'include.php' );


if ( isset( $_GET['c'] )) { $c = $_GET['c'];  } else { $c = 0; };

?>
<!DOCTYPE html>
<html>
  <head>
  <meta charset="utf-8">
  <title>TM7 Order</title>
    <link rel="shortcut icon" href="../favicon.ico?v=2" />
    <meta name="msapplication-TileColor" content="#ffffff">
    <meta name="theme-color" content="#009a3b">

    <meta name="viewport" content="width=device-width, initial-scale=1.0" charset="utf-8">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
    <meta http-equiv="X-UA-Compatible" content="IE=edge"/>

    <script type="text/javascript" src="codebase/suite.js"></script>
    <link rel="stylesheet" href="codebase/suite.css">
    <link rel="stylesheet" href="css/TM7preSA.css?t=2.1">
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
          <img class="hero" src="images/TM7_body2.jpg" alt="Thermomix TM7">
          <p class="kicker">Choose your Thermomix</p>
          <div class="image-options">
            <div class="image-option" onclick="selectImage(this, 'option1')"><img src="images/TM7.png" alt="TM7"><span>TM7 (R34.495)</span></div>
<!--            
            <div class="image-option" onclick="selectImage(this, 'option2')"><img src="images/TM7_cutter.png" alt="TM7+Cutter"><span>TM7 + Cutter (R36.445)</span></div>  
            <div class="image-option" onclick="selectImage(this, 'option3')"><img src="images/TM7_thermo.jpg" alt="TM7+Cutter"><span>TM7 + Thermoserver 2L (R35.470)</span></div>  
-->
          </div>
          <div class="layout_body" id="workplace"></div>
        </div>
        <p class="footer_text" id="footer" onclick="canPolicy();">Cancelation Policy</p>
    </main>

    <script>
    function website() {
      window.location.href = "https://southafrica.vorwerk-thermomix.com/";
    }
    var custForm, cbProvice, cbAdvisor, generalForm;
    var consultant = '<?php echo $c ?>';

    var cProduct = '';

    var f_general = {
        css: "bg-promo",
        align: "start",
        rows: [
            {
            name: "fsAddress",
            type: "fieldset",
            label: "Order information",        
            rows:[
                { type: "input", name: "id", label: "Id", labelWidth: "50px", labelPosition: "left", hidden: true, readOnly: true },
                { type: "input", name: "cOption", label: "cOption", labelWidth: "50px", labelPosition: "left", hidden: true, readOnly: true },
                { type: "input", name: "cusFullname",  label: "Name", labelPosition: "left", labelWidth: "50px", width: "400px",  placeholder: "fullname", readOnly: false , required: true 
                },
                {
                align: "start", 
                    cols: [
                        { id: "cusPhone", name: "cusPhone", type: "input", label: "Phone", labelWidth: "50px", width: "250px",  placeholder: "phone number", labelPosition: "left", maxlength: "20", gravity: "false", readOnly: false, required: true }
                    ]
                },
                {
                align: "start", 
                    cols: [
                        { id: "cusEmail", name: "cusEmail", type: "input", label: "E-mail", labelWidth: "50px", width: "400px",  placeholder: "e-mail address", labelPosition: "left", maxlength: "200", gravity: "false", validation: "email", readOnly: false, required: true }
                    ]
                },
                {
                align: "start", 
                    cols: [
                        { id: "cusStreet", name: "cusStreet", type: "input", label: "Street", labelWidth: "50px", width: "400px",  placeholder: "address", labelPosition: "left", maxlength: "200", gravity: "false", readOnly: false, required: true }
                    ]
                },
                {
                align: "start", 
                    cols: [
                        { id: "cusArea", name: "cusArea", type: "input", label: "Area", labelWidth: "50px", width: "350px",  placeholder: "area", labelPosition: "left", maxlength: "200", gravity: "false", readOnly: false, required: true }
                    ]
                },
                {      
                align: "start", 
                    cols: [
                        { id: "cusCity", name: "cusCity", type: "input", label: "City", labelWidth: "50px", width: "250px",  placeholder: "city", labelPosition: "left", maxlength: "200", gravity: "false", readOnly: false, required: true 
                        },
                        { id: "cusPostalcode", name: "cusPostalcode", type: "input", label: "P.Code", labelWidth: "60px", width: "150px",  placeholder: "zipcode", labelPosition: "left", maxlength: "5", gravity: "false", readOnly: false , required: true
                        }
                    ]
                },
                {      
                align: "start", 
                    cols: [
                        {
                        align: "start", 
                            cols: [
                                { id: "cusProvince", name: "cusProvince", type: "combo", label: "Province", labelWidth: "50px", width: "280px",  placeholder: "province", labelPosition: "left", maxlength: "20", gravity: "false", readOnly: false, required: true }
                            ]
                        },
                    ]
                },
                { type: "input", name: "compName",  label: "Company", labelPosition: "left", labelWidth: "50px", width: "400px",  placeholder: "company name", maxlength: "100", readOnly: false 
                },
                {
                align: "start", 
                    cols: [
                        { id: "VATnumber", name: "VATnumber", type: "input", label: "VAT No.", labelWidth: "50px", width: "250px",  placeholder: "vat no.", labelPosition: "left", maxlength: "15", gravity: "false", readOnly: false }
                    ]
                },
                {
                    type: "container", 
                    padding: "20px",
                    html: '<p class="tandc" id="footer" onclick="openTC();"><b>Tap here to read Terms and Conditions</b></p>'
                },
                {
                align: "start", 
                    cols: [
                        { id: "tandc", name: "tandc", type: "checkbox", label: "", text: "I have read, understand and agree to the Terms and Conditions of Cookmate (Pty) Ltd ", labelWidth: "0px", width: "350px",  placeholder: "area", labelPosition: "left", maxlength: "200", gravity: "false", readOnly: false, required: true }
                    ]
                },
                ]
            },
            {
            name: "fsIdenti",
            type: "fieldset",
            label: "Consultant",        
            rows:[
                 {
                align: "start", 
                    rows: [
                        { id: "advisorId", name: "advisorId", type: "combo", label: "", labelWidth: "100px", width: "270px",  labelPosition: "top", maxlength: "200", gravity: "false", readOnly: false 
                        },
                        { type: "container", name: "sep", label: "", width: 50, },
                        {
                            type: "container",  
                            name: "photo",
                            label: "",
                            height: 200,
                            width: 200,
                        },
                    ]
                },
                ]
            },
            {
                align: "end",
                cols: [
                    { type: "button", name: "send", view: "flat", text: "Send", submit: true, disabled: true, },
                ]
            }
        ]
    };
    generalForm = new dhx.Form("workplace", f_general);
    cbProvice = generalForm.getItem("cusProvince").getWidget();
    cbAdvisor = generalForm.getItem("advisorId").getWidget();
    cbAdvisor.data.load("commonQy.php?t=adv").then(function(){ 
        dhx.ajax.get("commonQy.php?t=init&c="+consultant).then(function (data) {
            console.log(data);
            var obj = JSON.parse(data);
            generalForm.setValue(obj);
            cbProvice.data.load("commonQy.php?t=prov").then(function(){ });
            generalForm.getItem("product").attachHTML(cProduct);
            console.log(obj);
        }).catch(function (err) {
                console.log(err);
        });
    });
    cbAdvisor.events.on("change", function(id){
        const photo = cbAdvisor.data.getItem(id).photo;
//      console.log(id+" "+photo);
        const html = '<div style="width: 100%; height: 100%;"><img src="images/adv/'+photo+'"></div>';
        generalForm.getItem("photo").attachHTML(html);
    });
    generalForm.events.on("change",function(name, new_value){
        const result = generalForm.validate(true);
        console.log(name,new_value,result);
        if ( result ) {
            generalForm.getItem("send").enable();
        }

    });

    generalForm.events.on("click", function(name,e){
        console.log(name+" "+e);
        if ( name == 'send' ) {
            const config = {
                header: "Order ",
                text: "Confirm order registration?",
                buttons: ["no", "yes"],
                buttonsAlignment: "center"
            };     
            dhx.confirm(config).then(function(answer){
                if (answer) {
                    const popup = new dhx.Popup({
                        css: "dhx_widget--border-shadow"
                    });
                    popup.attachHTML("<div style='padding: 10px; text-align: center; background-color: #009a3b; color: #ffffff;'>Processing ...<br/>Please wait, we are sending you the confirmation e-mail</div>");
                    const config = {
                        centering: true,
                        mode: "top",
                        indent: 20
                    };
                    const targetNode = document.getElementById("footer");
                    popup.show(targetNode);
                    generalForm.getItem("send").disable();
                    const sent = generalForm.send("po_order.php?t=f&r=0", "POST").then(function(data){
//                            message = JSON.parse(data);
//                        console.log(data);
                        window.location.href = "po_thanks.php";
                    });
                };
            });         
        };
    });

    function selectImage(element, value) {

        document.querySelectorAll('.image-option')
            .forEach(item => item.classList.remove('selected'));

        element.classList.add('selected');

        cProduct = value;
        generalForm.getItem("cOption").setValue(value);
        console.log(cProduct);
    }
    function openTC() {
        window.open("docs/CookMate_Terms_and_Conditions.pdf", "popup");
    }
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