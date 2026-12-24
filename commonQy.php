<?php 
include( 'include.php' );

if ( isset( $_GET['t'] )) { $t = $_GET['t'];  } else { $t = ''; };
if ( isset( $_GET['s'] )) { $s = $_GET['s'];  } else { $s = ''; };
if ( isset( $_GET['c'] )) { $c = $_GET['c'];  } else { $c = ''; };

if ( $t == 'prov' ) {

  	header("Content-type: application/json");
	$output = '';

    $output .= '[';

	    $output .= '{ "id": "EC", "value": "Eastern Cape (EC)" },';
	    $output .= '{ "id": "FS", "value": "Free State (FS)" },';
	    $output .= '{ "id": "GP", "value": "Gauteng (GP)" },';
	    $output .= '{ "id": "KZN", "value": "KwaZulu-Natal (KZN)" },';
	    $output .= '{ "id": "LP", "value": "Limpopo (LP)" },';
	    $output .= '{ "id": "MP", "value": "Mpumalanga (MP)" },';
	    $output .= '{ "id": "NW", "value": "North West (NW)" },';
	    $output .= '{ "id": "NC", "value": "Northern Cape (NC)" },';
	    $output .= '{ "id": "WC", "value": "Western Cape (WC)" }';

    $output .= ']';

    echo $output;
} 

if ( $t == 'adv' ) {

  	header("Content-type: application/json");
	$output = '';

    $output .= '[';

	    $output .= '{ "id": "76", "value": "Aleta Barry Hancock", "photo": "noImage.png" },';
	    $output .= '{ "id": "117", "value": "Amanda Maree", "photo": "noImage.png" },';
	    $output .= '{ "id": "24", "value": "Angelique Elia", "photo": "Angelique_Kalyvas.jpg" },';
//	    $output .= '{ "id": "26", "value": "Anishca Van De Giessen", "photo": "Anischka.jpg"},';
//	    $output .= '{ "id": "53", "value": "Anna Breytenbach", "photo": "noImage.png"},';
	    $output .= '{ "id": "14", "value": "Antonella Whittaker", "photo": "Antonella_Whittaker.jpg"},';
	    $output .= '{ "id": "96", "value": "Anya Watson", "photo": "noImage.png"},';
	    $output .= '{ "id": "113", "value": "Arlene Mapula Lerato", "photo": "noImage.png"},';
	    $output .= '{ "id": "66", "value": "Bernadette Briglin", "photo": "noImage.png" },';
//	    $output .= '{ "id": "17", "value": "Carine Robinson", "photo": "noImage.png" },';
	    $output .= '{ "id": "7", "value": "Carla Paxton", "photo": "noImage.png" },';
//	    $output .= '{ "id": "5", "value": "Carmel Nikiforou", "photo": "Cartmel_Nikifouro.jpg" },';
//	    $output .= '{ "id": "87", "value": "Chantelle Nicholson", "photo": "noImage.png" },';
	    $output .= '{ "id": "41", "value": "Chirene Hawke", "photo": "noImage.png" },';
	    $output .= '{ "id": "101", "value": "Cosmina Condrat", "photo": "noImage.png" },';
	    $output .= '{ "id": "80", "value": "Courtney Visser", "photo": "Courtney_Visser.jpg" },';
	    $output .= '{ "id": "121", "value": "Dalene Hösch", "photo": "noImage.png" },';
//	    $output .= '{ "id": "105", "value": "Deolinda Bairos", "photo": "noImage.png" },';
//	    $output .= '{ "id": "59", "value": "Deborah Colleen Ayub", "photo": "Debs Auyd.png" },';
	    $output .= '{ "id": "8", "value": "Emma Schultz", "photo": "Emma_Schultz.jpg" },';
	    $output .= '{ "id": "88", "value": "Estmia Pienaar", "photo": "noImage.png" },';
	    $output .= '{ "id": "15", "value": "Eugene le Roux", "photo": "Eugene_Roux.jpg" },';
	    $output .= '{ "id": "57", "value": "Gena Grobbellar", "photo": "noImage.png" },';
//	    $output .= '{ "id": "70", "value": "Gabriella Van Schoor", "photo": "noImage.png" },';
	    $output .= '{ "id": "23", "value": "Heidi Gouws", "photo": "Heide.jpg" },';
//	    $output .= '{ "id": "78", "value": "Heidi Loggerenberg", "photo": "noImage.png" },';
	    $output .= '{ "id": "3", "value": "Helene Viljoen", "photo": "Helene_Viljoen.jpg" },';
	    $output .= '{ "id": "115", "value": "Helga Nel", "photo": "noImage.png" },';
	    $output .= '{ "id": "39", "value": "Hilmary Theodor", "photo": "Hilmary_Theodor.jpg" },';
	    $output .= '{ "id": "107", "value": "Hilton Berry", "photo": "Hilton_Berry.png" },';
	    $output .= '{ "id": "49", "value": "Iné de Vries", "photo": "Ine_Vries.jpg" },';
	    $output .= '{ "id": "79", "value": "Jacqueline de Gouveia", "photo": "Jacky.jpg" },';
	    $output .= '{ "id": "119", "value": "Janietzche Megun", "photo": "noImage.png" },';
//	    $output .= '{ "id": "43", "value": "Jenna Crilly", "photo": "Jenna_Crilly.png" },';
	    $output .= '{ "id": "13", "value": "Jennifer Ruinaard", "photo": "Jennifer_Ruinaard.jpg" },';
//	    $output .= '{ "id": "4", "value": "Jowie Moleofe", "photo": "noImage.png" },';
	    $output .= '{ "id": "22", "value": "Karen Chemaly-Varejes", "photo": "noImage.png" },';
	    $output .= '{ "id": "95", "value": "Kerry Garner Venter", "photo": "noImage.png" },';
	    $output .= '{ "id": "93", "value": "Kim Zanasi", "photo": "noImage.png" },';
	    $output .= '{ "id": "75", "value": "Lauren Hall", "photo": "noImage.png" },';
	    $output .= '{ "id": "114", "value": "Leana Delport", "photo": "noImage.png" },';
	    $output .= '{ "id": "102", "value": "Lehan Van Vuuren", "photo": "noImage.png" },';
	    $output .= '{ "id": "103", "value": "Liezel Bruwer", "photo": "noImage.png" },';
	    $output .= '{ "id": "106", "value": "Lisa Korver", "photo": "noImage.png" },';
	    $output .= '{ "id": "84", "value": "Lina Nel", "photo": "Lina_Nel.png" },';
//	    $output .= '{ "id": "86", "value": "Lizelle Grove", "photo": "noImage.png" },';
	    $output .= '{ "id": "108", "value": "Luzanne Smith", "photo": "noImage.png" },';
	    $output .= '{ "id": "30", "value": "Marcel Petrig", "photo": "Marcel_Petrig.jpg" },';
	    $output .= '{ "id": "50", "value": "Marilize Nel", "photo": "Marilize.png" },';
	    $output .= '{ "id": "2", "value": "Martli Petrig", "photo": "Martli_Petrig.jpg" },';
	    $output .= '{ "id": "81", "value": "Merrilyn Maas", "photo": "noImage.png" },';
	    $output .= '{ "id": "110", "value": "Michael John Ling", "photo": "noImage.png" },';
	    $output .= '{ "id": "31", "value": "Michael Robinson", "photo": "Michael_Robinson.jpg" },';
	    $output .= '{ "id": "118", "value": "Michelle de Bruin", "photo": "noImage.png" },';
//	    $output .= '{ "id": "46", "value": "Mona Hanekom", "photo": "Mona_Hanekom.jpg" },';
//	    $output .= '{ "id": "89", "value": "Moshidi Mokala", "photo": "noImage.png" },';
	    $output .= '{ "id": "40", "value": "Nicky Barber", "photo": "Nicky_Barber.jpg" },';
//	    $output .= '{ "id": "34", "value": "Nicholas Ellender", "photo": "Nic_Ellender.jpg" },';
	    $output .= '{ "id": "85", "value": "Pamela Tulleken", "photo": "noImage.png" },';
//	    $output .= '{ "id": "97", "value": "Paula Thomson", "photo": "noImage.png" },';
	    $output .= '{ "id": "6", "value": "Rencia van Aswegen", "photo": "Rencia_Bouwer.jpg" },';
//	    $output .= '{ "id": "104", "value": "Rina Wessels", "photo": "noImage.png" },';
	    $output .= '{ "id": "11", "value": "Safiyya Nanabhay", "photo": "noImage.png" },';
	    $output .= '{ "id": "116", "value": "Sandra Bolus", "photo": "noImage.jpg" },';
//	    $output .= '{ "id": "37", "value": "Sandy Smuts", "photo": "Sandy_Smuts.jpg" },';
//	    $output .= '{ "id": "36", "value": "Shireen Padmani Chetty", "photo": "Shireen_Chetty.jpg" },';
	    $output .= '{ "id": "112", "value": "Shirley Wittig", "photo": "noImage.png" },';
	    $output .= '{ "id": "120", "value": "Sibel Yazici", "photo": "noImage.png" },';
	    $output .= '{ "id": "18", "value": "Soula Christos", "photo": "Soula_Christos.jpg" },';
//	    $output .= '{ "id": "47", "value": "Storm Mackillican", "photo": "Storm Mackillican.jpg" },';
	    $output .= '{ "id": "83", "value": "Sumaya West", "photo": "Sumaya_West.png" },';
//	    $output .= '{ "id": "21", "value": "Susan Britz", "photo": "noImage.png" },';
//	    $output .= '{ "id": "61", "value": "Susan Ross", "photo": "Susan Ross.jpg" },';
	    $output .= '{ "id": "42", "value": "William Thomas", "photo": "noImage.png" },';
	    $output .= '{ "id": "74", "value": "Xenia Van Vuuren", "photo": "noImage.png" },';
	    $output .= '{ "id": "94", "value": "Yael Romberg", "photo": "noImage.png" },';
	    $output .= '{ "id": "1", "value": "without Consultant", "photo": "noImage.png" }';

    $output .= ']';

    echo $output;
} 

if ( $t == 'init' ) {
	$sql = "SELECT cast(RIGHT(advCode,6) as integer) 
				  FROM entAdvisor
					  WHERE advId = ? ";
//      $db->debug=1;
    $rows_emps = $db->Execute($sql, [$c]);

    $dataJson = new stdClass();
    if(!$rows_emps->EOF) {
      $dataJson->advisorId = ($rows_emps->fields[0]);
      $dataJson->exist = true;
    } else {
      $dataJson->id = 0;
      $dataJson->advisorId = 0;
      $dataJson->exist = false;
    }

  $myJSON = json_encode($dataJson);
  echo $myJSON;

}
?>
