var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_TingkatBahayaErosiKecamatanAmpekKotoAgam_1 = new ol.format.GeoJSON();
var features_TingkatBahayaErosiKecamatanAmpekKotoAgam_1 = format_TingkatBahayaErosiKecamatanAmpekKotoAgam_1.readFeatures(json_TingkatBahayaErosiKecamatanAmpekKotoAgam_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TingkatBahayaErosiKecamatanAmpekKotoAgam_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TingkatBahayaErosiKecamatanAmpekKotoAgam_1.addFeatures(features_TingkatBahayaErosiKecamatanAmpekKotoAgam_1);
var lyr_TingkatBahayaErosiKecamatanAmpekKotoAgam_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TingkatBahayaErosiKecamatanAmpekKotoAgam_1, 
                style: style_TingkatBahayaErosiKecamatanAmpekKotoAgam_1,
                popuplayertitle: 'Tingkat Bahaya Erosi Kecamatan Ampek Koto, Agam',
                interactive: true,
    title: 'Tingkat Bahaya Erosi Kecamatan Ampek Koto, Agam<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKotoAgam_1_0.png" /> <br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKotoAgam_1_1.png" /> Sangat Ringan<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKotoAgam_1_2.png" /> Ringan<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKotoAgam_1_3.png" /> Sedang<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKotoAgam_1_4.png" /> Berat<br />\
    <img src="styles/legend/TingkatBahayaErosiKecamatanAmpekKotoAgam_1_5.png" /> Sangat Berat<br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_TingkatBahayaErosiKecamatanAmpekKotoAgam_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_TingkatBahayaErosiKecamatanAmpekKotoAgam_1];
lyr_TingkatBahayaErosiKecamatanAmpekKotoAgam_1.set('fieldAliases', {'fid': 'fid', 'DN': 'Laju Erosi (ton/ha/tahun)', 'Kelas': 'Kelas', 'Keterangan': 'Keterangan', });
lyr_TingkatBahayaErosiKecamatanAmpekKotoAgam_1.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', 'Kelas': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_TingkatBahayaErosiKecamatanAmpekKotoAgam_1.set('fieldLabels', {'fid': 'hidden field', 'DN': 'inline label - always visible', 'Kelas': 'hidden field', 'Keterangan': 'inline label - always visible', });
lyr_TingkatBahayaErosiKecamatanAmpekKotoAgam_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'multiply';
});