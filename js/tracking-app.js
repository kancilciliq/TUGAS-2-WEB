new Vue({
    el: '#app',
    data: {
        pengirimanList: [
            { kode: "REG", nama: "Reguler (3-5 hari)" },
            { kode: "EXP", nama: "Ekspres (1-2 hari)" }
        ],
        paket: [
            { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
            { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
        ],
        tracking: {
            "DO2025-001": {
                nim: "123456789",
                nama: "Rina Wulandari",
                status: "Dalam Perjalanan",
                ekspedisi: "Reguler (3-5 hari)",
                tanggalKirim: "2025-08-25",
                paket: "PAKET-UT-001",
                total: 120000,
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                    { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" }
                ]
            }
        },
        formDO: {
            nomorDO: '',
            nim: '050444941',
            nama: 'M. Murtadlo',
            ekspedisi: '',
            paket: '',
            tanggalKirim: new Date().toISOString().split('T')[0],
            total: 0
        }
    },
    created() {
        this.generateNomorDO();
    },
    computed: {
        // Mendapatkan detail paket yang dipilih dari elemen <select>
        detailPaketTerpilih() {
            return this.paket.find(p => p.kode === this.formDO.paket) || null;
        }
    },
    watch: {
        // Memantau perubahan formDO.paket untuk mengupdate formDO.total secara otomatis
        'formDO.paket'(newVal) {
            let paketTerpilih = this.paket.find(p => p.kode === newVal);
            if (paketTerpilih) {
                this.formDO.total = paketTerpilih.harga;
            } else {
                this.formDO.total = 0;
            }
        }
    },
    methods: {
        generateNomorDO() {
            const tahun = new Date().getFullYear();
            // Menghitung jumlah object keys saat ini dan menambahkan 1 untuk urutan selanjutnya
            const jumlahDO = Object.keys(this.tracking).length + 1;
            // PadStart memastikan format sequence tiga digit (001, 002, dst)
            this.formDO.nomorDO = `DO${tahun}-${String(jumlahDO).padStart(3, '0')}`;
        },
        buatDO() {
            const nomorBaru = this.formDO.nomorDO;
            
            // Menyisipkan data baru ke objek tracking
            this.$set(this.tracking, nomorBaru, {
                nim: this.formDO.nim,
                nama: this.formDO.nama,
                status: "Diproses",
                ekspedisi: this.formDO.ekspedisi,
                tanggalKirim: this.formDO.tanggalKirim,
                paket: this.formDO.paket,
                total: this.formDO.total,
                perjalanan: [
                    { 
                        waktu: new Date().toLocaleString('id-ID'), 
                        keterangan: "Pesanan masuk dan sedang disiapkan" 
                    }
                ]
            });

            alert(`Berhasil menambahkan DO dengan nomor ${nomorBaru}`);
            
            // Mengatur ulang state ke isian default setelah input sukses
            this.formDO = {
                nomorDO: '',
                nim: '050444941',
                nama: 'M. Murtadlo',
                ekspedisi: '',
                paket: '',
                tanggalKirim: new Date().toISOString().split('T')[0],
                total: 0
            };
            this.generateNomorDO(); // Generate nomor urut baru
        }
    }
});