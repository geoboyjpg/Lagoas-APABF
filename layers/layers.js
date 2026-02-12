var wms_layers = [];

var lyr_GoogleSatellite = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a> &nbsp&nbsp ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
        
var format_municipios_apabf_linha = new ol.format.GeoJSON();
var features_municipios_apabf_linha = format_municipios_apabf_linha.readFeatures(json_municipios_apabf_linha, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_municipios_apabf_linha = new ol.source.Vector({
    attributions: '<a class="legend"><img src="styles/legend/municipios_apabf_linha.png" /> <b>municipios_apabf_linha</b>'
    });
var lyr_municipios_apabf_linha = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_municipios_apabf_linha, 
    permalink: "municipios_apabf_linha",
    popuplayertitle: 'municipios_apabf_linha',
    creationdate: '2026-02-12 09:31:48',
    interactive: true,
    style: style_municipios_apabf_linha,
    title: '<img src="styles/legend/municipios_apabf_linha.png" /> municipios_apabf_linha'
    });
var featureCounter_municipios_apabf_linha = 1;
jsonSource_municipios_apabf_linha.on('addfeature', function (event) {
    var feature = event.feature;
    feature.set("idO", featureCounter_municipios_apabf_linha++);
    feature.set("layerObject", lyr_municipios_apabf_linha);
});        
jsonSource_municipios_apabf_linha.addFeatures(features_municipios_apabf_linha);

var format_lagoas_atualizando_oficial = new ol.format.GeoJSON();
var features_lagoas_atualizando_oficial = format_lagoas_atualizando_oficial.readFeatures(json_lagoas_atualizando_oficial, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lagoas_atualizando_oficial = new ol.source.Vector({
    attributions: '<a class="legend"><img src="styles/legend/lagoas_atualizando_oficial.png" /> <b>lagoas_atualizando_oficial</b>'
    });
var lyr_lagoas_atualizando_oficial = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_lagoas_atualizando_oficial, 
    permalink: "lagoas_atualizando_oficial",
    popuplayertitle: 'lagoas_atualizando_oficial',
    creationdate: '2026-02-12 09:31:48',
    interactive: true,
    style: style_lagoas_atualizando_oficial,
    title: '<img src="styles/legend/lagoas_atualizando_oficial.png" /> lagoas_atualizando_oficial'
    });
var featureCounter_lagoas_atualizando_oficial = 1;
jsonSource_lagoas_atualizando_oficial.on('addfeature', function (event) {
    var feature = event.feature;
    feature.set("idO", featureCounter_lagoas_atualizando_oficial++);
    feature.set("layerObject", lyr_lagoas_atualizando_oficial);
});        
jsonSource_lagoas_atualizando_oficial.addFeatures(features_lagoas_atualizando_oficial);

var format_limites_apabf_linha_adaptado = new ol.format.GeoJSON();
var features_limites_apabf_linha_adaptado = format_limites_apabf_linha_adaptado.readFeatures(json_limites_apabf_linha_adaptado, 
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_limites_apabf_linha_adaptado = new ol.source.Vector({
    attributions: '<a class="legend"><img src="styles/legend/limites_apabf_linha_adaptado.png" /> <b>limites_apabf_linha_adaptado</b>'
    });
var lyr_limites_apabf_linha_adaptado = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_limites_apabf_linha_adaptado, 
    permalink: "limites_apabf_linha_adaptado",
    popuplayertitle: 'limites_apabf_linha_adaptado',
    creationdate: '2026-02-12 09:31:48',
    interactive: false,
    style: style_limites_apabf_linha_adaptado,
    title: '<img src="styles/legend/limites_apabf_linha_adaptado.png" /> limites_apabf_linha_adaptado'
    });
var featureCounter_limites_apabf_linha_adaptado = 1;
jsonSource_limites_apabf_linha_adaptado.on('addfeature', function (event) {
    var feature = event.feature;
    feature.set("idO", featureCounter_limites_apabf_linha_adaptado++);
    feature.set("layerObject", lyr_limites_apabf_linha_adaptado);
});        
jsonSource_limites_apabf_linha_adaptado.addFeatures(features_limites_apabf_linha_adaptado);



window.layersLoadedFlag = true;
const layersLoaded = new Event('layersLoaded');
document.dispatchEvent(layersLoaded);

lyr_GoogleSatellite.setVisible(true);lyr_municipios_apabf_linha.setVisible(true);lyr_lagoas_atualizando_oficial.setVisible(true);lyr_limites_apabf_linha_adaptado.setVisible(true);
var layersList = [lyr_GoogleSatellite,lyr_municipios_apabf_linha,lyr_lagoas_atualizando_oficial,lyr_limites_apabf_linha_adaptado];
lyr_municipios_apabf_linha.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIA': 'CD_REGIA', 'NM_REGIA': 'NM_REGIA', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCU': 'CD_CONCU', 'NM_CONCU': 'NM_CONCU', 'AREA_KM2': 'AREA_KM2', });
lyr_lagoas_atualizando_oficial.set('fieldAliases', {'gid': 'gid', 'codigo': 'codigo', 'nmoriginal': 'nmoriginal', 'nuperimkm': 'nuperimkm', 'nuareakm2': 'nuareakm2', 'nuareaha': 'nuareaha', 'nucompgeom': 'nucompgeom', 'nmufe': 'nmufe', 'nmmun': 'nmmun', 'cd_microRH': 'cd_microRH', 'nm_microRH': 'nm_microRH', 'cd_mesoRH': 'cd_mesoRH', 'nm_mesoRH': 'nm_mesoRH', 'cd_macroRH': 'cd_macroRH', 'nm_macroRH': 'nm_macroRH', 'latitutde': 'latitutde', 'longitude': 'longitude', 'area_ha': 'area_ha', 'area_apa_h': 'area_apa_h', 'perc_area': 'perc_area', 'num_lagoa': 'num_lagoa', });
lyr_limites_apabf_linha_adaptado.set('fieldAliases', {'Id': 'Id', 'area': 'area', 'PERÍMETRO': 'PERÍMETRO', 'CODIGO': 'CODIGO', 'NM_ILHA': 'NM_ILHA', 'NM_MUN': 'NM_MUN', 'AREA_KM2': 'AREA_KM2', 'AREA_M2': 'AREA_M2', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'LOCALIDADE': 'LOCALIDADE', 'PERT_UC': 'PERT_UC', 'layer': 'layer', 'path': 'path', });
lyr_municipios_apabf_linha.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIA': 'TextEdit', 'NM_REGIA': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCU': 'TextEdit', 'NM_CONCU': 'TextEdit', 'AREA_KM2': 'TextEdit', 'layerObject': 'Hidden', 'idO': 'Hidden'});
lyr_lagoas_atualizando_oficial.set('fieldImages', {'gid': 'TextEdit', 'codigo': 'TextEdit', 'nmoriginal': 'TextEdit', 'nuperimkm': 'TextEdit', 'nuareakm2': 'TextEdit', 'nuareaha': 'TextEdit', 'nucompgeom': 'TextEdit', 'nmufe': 'TextEdit', 'nmmun': 'TextEdit', 'cd_microRH': 'TextEdit', 'nm_microRH': 'TextEdit', 'cd_mesoRH': 'TextEdit', 'nm_mesoRH': 'TextEdit', 'cd_macroRH': 'TextEdit', 'nm_macroRH': 'TextEdit', 'latitutde': 'TextEdit', 'longitude': 'TextEdit', 'area_ha': 'TextEdit', 'area_apa_h': 'TextEdit', 'perc_area': 'TextEdit', 'num_lagoa': 'TextEdit', 'layerObject': 'Hidden', 'idO': 'Hidden'});
lyr_limites_apabf_linha_adaptado.set('fieldImages', {'Id': 'Range', 'area': 'TextEdit', 'PERÍMETRO': 'TextEdit', 'CODIGO': 'TextEdit', 'NM_ILHA': 'TextEdit', 'NM_MUN': 'TextEdit', 'AREA_KM2': 'TextEdit', 'AREA_M2': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'LOCALIDADE': 'TextEdit', 'PERT_UC': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'layerObject': 'Hidden', 'idO': 'Hidden'});
lyr_municipios_apabf_linha.set('fieldLabels', {'CD_MUN': 'hidden field', 'NM_MUN': 'hidden field', 'CD_RGI': 'hidden field', 'NM_RGI': 'hidden field', 'CD_RGINT': 'hidden field', 'NM_RGINT': 'hidden field', 'CD_UF': 'hidden field', 'NM_UF': 'hidden field', 'SIGLA_UF': 'hidden field', 'CD_REGIA': 'hidden field', 'NM_REGIA': 'hidden field', 'SIGLA_RG': 'hidden field', 'CD_CONCU': 'hidden field', 'NM_CONCU': 'hidden field', 'AREA_KM2': 'hidden field', });
lyr_lagoas_atualizando_oficial.set('fieldLabels', {'gid': 'hidden field', 'codigo': 'header label - visible with data', 'nmoriginal': 'header label - always visible', 'nuperimkm': 'hidden field', 'nuareakm2': 'hidden field', 'nuareaha': 'hidden field', 'nucompgeom': 'hidden field', 'nmufe': 'hidden field', 'nmmun': 'header label - always visible', 'cd_microRH': 'hidden field', 'nm_microRH': 'hidden field', 'cd_mesoRH': 'hidden field', 'nm_mesoRH': 'hidden field', 'cd_macroRH': 'hidden field', 'nm_macroRH': 'hidden field', 'latitutde': 'hidden field', 'longitude': 'hidden field', 'area_ha': 'hidden field', 'area_apa_h': 'hidden field', 'perc_area': 'hidden field', 'num_lagoa': 'hidden field', });
lyr_limites_apabf_linha_adaptado.set('fieldLabels', {'Id': 'hidden field', 'area': 'hidden field', 'PERÍMETRO': 'hidden field', 'CODIGO': 'hidden field', 'NM_ILHA': 'no label', 'NM_MUN': 'no label', 'AREA_KM2': 'no label', 'AREA_M2': 'no label', 'LATITUDE': 'no label', 'LONGITUDE': 'no label', 'LOCALIDADE': 'no label', 'PERT_UC': 'no label', 'layer': 'no label', 'path': 'no label', });
