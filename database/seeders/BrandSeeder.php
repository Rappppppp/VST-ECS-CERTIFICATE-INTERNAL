<?php

namespace Database\Seeders;

use App\Models\Brand;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brands = ['Acer', 'Acerpure', 'Adobe', 'Advance Ai', 'Alibaba', 'Allies Telesis', 'Apc', 'Apple', 'Asus', 'Audiocodes', 'Aukey', 'Autodesk', 'Automation Anywhere', 'Avaya', 'Aws', 'Canon', 'Choetech', 'Cisco Meraki', 'Cisco', 'Cisco Meraki', 'Cloudera', 'Cohesity', 'Commvault', 'Cyberpower', 'Dahua', 'Delinea', 'Delltech', 'Dell Tech', 'Dlink', 'Docusign', 'Eaton', 'Elastic', 'Extreme Networks', 'Fiberhome', 'Forcepoint', 'Formlabs', 'Fortinet', 'Fujifilm', 'Fusion', 'Genius', 'Google Cloud', 'Google Workspace', 'Go Qloud', 'H3C', 'Hexnode', 'Hitachi Vantara', 'Honeywell', 'Hpe', 'Hpe Aruba', 'Hpi', 'Huawei', 'Hyperx', 'Hytera', 'Ibm', 'Ibm Redhat', 'Iboss', 'Imou', 'Infinix', 'Informatica', 'Juniper', 'Kaspersky', 'Kodak Alaris', 'Lenovo', 'Lg', 'Mellanox', 'Menlo', 'Mi', 'Microsoft', 'Microsoft Surface', 'Neat', 'Netapp', 'Newline', 'Nintendo Switch', 'Nutanix', 'Nvidia', 'Opentext', 'Oppo', 'Oracle', 'Paloalto', 'Panasonic', 'Poly', 'Purestorage', 'Realme', 'Redhat', 'Ren3', 'Riverbed', 'Rsa', 'Rubrik', 'Samsung', 'Sap', 'Seagate', 'Segway', 'Silver Peak', 'Sonicwall', 'Stellar Cyber', 'Sunmi', 'Sunra', 'Supermicro', 'Suse', 'Synology', 'Tcl', 'Tecno', 'Tencent', 'Toshiba', 'Trellix', 'Trend Micro', 'Ttracing', 'Veeam', 'Versa', 'Vertiv', 'Vivo', 'Vmware', 'Xfusion', 'Xiaomi', 'Yugabyte', 'Zebra', 'Zoom'];

        $cleanedBrands = [];

        foreach ($brands as $brand) {
           $cleanedBrands[] = [
                'name' => $brand,
                'filename' => strtolower(str_replace(' ', '_', $brand)) . '.png',
            ];
        }

        Brand::insert($cleanedBrands);
    }
}
