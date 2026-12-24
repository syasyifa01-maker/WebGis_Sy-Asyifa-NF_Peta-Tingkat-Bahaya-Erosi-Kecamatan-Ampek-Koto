var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_TingkatBahayaErosiKecamatanAmpekKoto_1 = new ol.format.GeoJSON();
var features_TingkatBahayaErosiKecamatanAmpekKoto_1 = format_TingkatBahayaErosiKecamatanAmpekKoto_1.readFeatures(json_TingkatBahayaErosiKecamatanAmpekKoto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TingkatBahayaErosiKecamatanAmpekKoto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TingkatBahayaErosiKecamatanAmpekKoto_1.addFeatures(features_TingkatBahayaErosiKecamatanAmpekKoto_1);
var lyr_TingkatBahayaErosiKecamatanAmpekKoto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TingkatBahayaErosiKecamatanAmpekKoto_1, 
                style: style_TingkatBahayaErosiKecamatanAmpekKoto_1,
                popuplayertitle: 'Tingkat Bahaya Erosi Kecamatan Ampek Koto',
                interactive: true,
    title: 'Tingkat Bahaya Erosi Kecamatan Ampek Koto<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKoto_1_0.png" /> Erosi Sangat Ringan<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKoto_1_1.png" /> Erosi Ringan<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKoto_1_2.png" /> Erosi Sedang<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKoto_1_3.png" /> Erosi Berat<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKoto_1_4.png" /> Erosi Sangat Berat<br />' });

lyr_ESRITopo_0.setVisible(true);lyr_TingkatBahayaErosiKecamatanAmpekKoto_1.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_TingkatBahayaErosiKecamatanAmpekKoto_1];
lyr_TingkatBahayaErosiKecamatanAmpekKoto_1.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'KelasErosi': 'KelasErosi', });
lyr_TingkatBahayaErosiKecamatanAmpekKoto_1.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', 'KelasErosi': '', });
lyr_TingkatBahayaErosiKecamatanAmpekKoto_1.set('fieldLabels', {'fid': 'no label', 'DN': 'inline label - always visible', 'KelasErosi': 'inline label - always visible', });
lyr_TingkatBahayaErosiKecamatanAmpekKoto_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});