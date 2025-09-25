var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.414000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_Flyfoto_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://wms.geonorge.no/skwms1/wms.nib",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ortofoto",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Flyfoto',
                            popuplayertitle: 'Flyfoto',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Flyfoto_1, 0]);
var format_Alleregulerteleikeplasser_2 = new ol.format.GeoJSON();
var features_Alleregulerteleikeplasser_2 = format_Alleregulerteleikeplasser_2.readFeatures(json_Alleregulerteleikeplasser_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Alleregulerteleikeplasser_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Alleregulerteleikeplasser_2.addFeatures(features_Alleregulerteleikeplasser_2);
var lyr_Alleregulerteleikeplasser_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Alleregulerteleikeplasser_2, 
                style: style_Alleregulerteleikeplasser_2,
                popuplayertitle: 'Alle regulerte leikeplasser',
                interactive: false,
                title: '<img src="styles/legend/Alleregulerteleikeplasser_2.png" /> Alle regulerte leikeplasser'
            });
var format_Kommunaleleikeplasser_3 = new ol.format.GeoJSON();
var features_Kommunaleleikeplasser_3 = format_Kommunaleleikeplasser_3.readFeatures(json_Kommunaleleikeplasser_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kommunaleleikeplasser_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kommunaleleikeplasser_3.addFeatures(features_Kommunaleleikeplasser_3);
var lyr_Kommunaleleikeplasser_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kommunaleleikeplasser_3, 
                style: style_Kommunaleleikeplasser_3,
                popuplayertitle: 'Kommunale leikeplasser',
                interactive: false,
                title: '<img src="styles/legend/Kommunaleleikeplasser_3.png" /> Kommunale leikeplasser'
            });
var group_Leikeplasser = new ol.layer.Group({
                                layers: [lyr_Alleregulerteleikeplasser_2,lyr_Kommunaleleikeplasser_3,],
                                fold: 'open',
                                title: 'Leikeplasser'});
var group_Openstreetmap = new ol.layer.Group({
                                layers: [lyr_OSMStandard_0,],
                                fold: 'close',
                                title: 'Open street map'});

lyr_OSMStandard_0.setVisible(true);lyr_Flyfoto_1.setVisible(false);lyr_Alleregulerteleikeplasser_2.setVisible(false);lyr_Kommunaleleikeplasser_3.setVisible(true);
var layersList = [group_Openstreetmap,lyr_Flyfoto_1,group_Leikeplasser];
lyr_Alleregulerteleikeplasser_2.set('fieldAliases', {'Source': 'Source', 'gml_id': 'gml_id', 'lokalId': 'lokalId', 'navnerom': 'navnerom', 'versjonId': 'versjonId', 'oppdaterin': 'oppdaterin', 'kommunenum': 'kommunenum', 'planidenti': 'planidenti', 'vertikalni': 'vertikalni', 'regulering': 'regulering', 'f�rsteDi': 'f�rsteDi', 'feltbetegn': 'feltbetegn', 'utnyttings': 'utnyttings', 'utnyttin_1': 'utnyttin_1', 'avkj�rse': 'avkj�rse', });
lyr_Kommunaleleikeplasser_3.set('fieldAliases', {'Source': 'Source', 'MATRIKKELN': 'MATRIKKELN', 'MATRIKKE00': 'MATRIKKE00', 'MATRIKKE01': 'MATRIKKE01', 'MATRIKKE02': 'MATRIKKE02', 'MATRIKKE03': 'MATRIKKE03', 'HOVEDTEIG': 'HOVEDTEIG', 'TEIGMEDFLE': 'TEIGMEDFLE', 'UREGJORDSA': 'UREGJORDSA', 'TVIST': 'TVIST', 'AVKLARTEIE': 'AVKLARTEIE', 'BEREGNETAR': 'BEREGNETAR', 'BEREGNET00': 'BEREGNET00', 'PUNKTFESTE': 'PUNKTFESTE', 'TEIGFLEREM': 'TEIGFLEREM', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'X': 'X', 'Y': 'Y', 'Z': 'Z', 'AREAL': 'AREAL', 'gml_id': 'gml_id', 'lokalId': 'lokalId', 'navnerom': 'navnerom', 'versjonId': 'versjonId', 'oppdaterin': 'oppdaterin', 'kommunenum': 'kommunenum', 'planidenti': 'planidenti', 'vertikalni': 'vertikalni', 'regulering': 'regulering', 'førsteDig': 'førsteDig', 'feltbetegn': 'feltbetegn', 'utnyttings': 'utnyttings', 'utnyttin_1': 'utnyttin_1', 'avkjørsel': 'avkjørsel', });
lyr_Alleregulerteleikeplasser_2.set('fieldImages', {'Source': '', 'gml_id': '', 'lokalId': '', 'navnerom': '', 'versjonId': '', 'oppdaterin': '', 'kommunenum': '', 'planidenti': '', 'vertikalni': '', 'regulering': '', 'f�rsteDi': '', 'feltbetegn': '', 'utnyttings': '', 'utnyttin_1': '', 'avkj�rse': '', });
lyr_Kommunaleleikeplasser_3.set('fieldImages', {'Source': '', 'MATRIKKELN': '', 'MATRIKKE00': '', 'MATRIKKE01': '', 'MATRIKKE02': '', 'MATRIKKE03': '', 'HOVEDTEIG': '', 'TEIGMEDFLE': '', 'UREGJORDSA': '', 'TVIST': '', 'AVKLARTEIE': '', 'BEREGNETAR': '', 'BEREGNET00': '', 'PUNKTFESTE': '', 'TEIGFLEREM': '', 'fme_basena': '', 'fme_datase': '', 'X': '', 'Y': '', 'Z': '', 'AREAL': '', 'gml_id': '', 'lokalId': '', 'navnerom': '', 'versjonId': '', 'oppdaterin': '', 'kommunenum': '', 'planidenti': '', 'vertikalni': '', 'regulering': '', 'førsteDig': '', 'feltbetegn': '', 'utnyttings': '', 'utnyttin_1': '', 'avkjørsel': '', });
lyr_Alleregulerteleikeplasser_2.set('fieldLabels', {'Source': 'no label', 'gml_id': 'no label', 'lokalId': 'no label', 'navnerom': 'no label', 'versjonId': 'no label', 'oppdaterin': 'no label', 'kommunenum': 'no label', 'planidenti': 'no label', 'vertikalni': 'no label', 'regulering': 'no label', 'f�rsteDi': 'no label', 'feltbetegn': 'no label', 'utnyttings': 'no label', 'utnyttin_1': 'no label', 'avkj�rse': 'no label', });
lyr_Kommunaleleikeplasser_3.set('fieldLabels', {'Source': 'no label', 'MATRIKKELN': 'no label', 'MATRIKKE00': 'no label', 'MATRIKKE01': 'no label', 'MATRIKKE02': 'no label', 'MATRIKKE03': 'no label', 'HOVEDTEIG': 'no label', 'TEIGMEDFLE': 'no label', 'UREGJORDSA': 'no label', 'TVIST': 'no label', 'AVKLARTEIE': 'no label', 'BEREGNETAR': 'no label', 'BEREGNET00': 'no label', 'PUNKTFESTE': 'no label', 'TEIGFLEREM': 'no label', 'fme_basena': 'no label', 'fme_datase': 'no label', 'X': 'no label', 'Y': 'no label', 'Z': 'no label', 'AREAL': 'no label', 'gml_id': 'no label', 'lokalId': 'no label', 'navnerom': 'no label', 'versjonId': 'no label', 'oppdaterin': 'no label', 'kommunenum': 'no label', 'planidenti': 'no label', 'vertikalni': 'no label', 'regulering': 'no label', 'førsteDig': 'no label', 'feltbetegn': 'no label', 'utnyttings': 'no label', 'utnyttin_1': 'no label', 'avkjørsel': 'no label', });
lyr_Kommunaleleikeplasser_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});