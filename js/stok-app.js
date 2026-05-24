new Vue({
    el: '#app',
    data: {
        upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        stok: [
            { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024, cetak ulang</em>" },
            { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", harga: 60000, qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
            { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", kategori: "Praktikum", upbjj: "Surabaya", lokasiRak: "R3-B2", harga: 80000, qty: 12, safety: 10, catatanHTML: "Butuh <u>pendingin</u> untuk kit basah" },
            { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-C1", harga: 55000, qty: 2, safety: 8, catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder" }
        ],
        filter: {
            upbjj: '',
            kategori: '',
            butuhReorder: false,
            sortBy: ''
        },
        form: {
            kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', qty: '', safety: '', harga: '', catatanHTML: ''
        },
        editMode: false
    },
    computed: {
        filteredData() {
            let result = this.stok;

            // Filter UT-Daerah
            if (this.filter.upbjj) {
                result = result.filter(item => item.upbjj === this.filter.upbjj);
            }
            // Filter Kategori (Dependent)
            if (this.filter.upbjj && this.filter.kategori) {
                result = result.filter(item => item.kategori === this.filter.kategori);
            }
            // Filter Re-order
            if (this.filter.butuhReorder) {
                result = result.filter(item => item.qty < item.safety || item.qty === 0);
            }
            
            // Sorting
            if (this.filter.sortBy === 'judul') {
                result = result.slice().sort((a, b) => a.judul.localeCompare(b.judul));
            } else if (this.filter.sortBy === 'stok') {
                result = result.slice().sort((a, b) => a.qty - b.qty);
            } else if (this.filter.sortBy === 'harga') {
                result = result.slice().sort((a, b) => a.harga - b.harga);
            }

            return result;
        }
    },
    watch: {
        // Watcher 1: Mereset filter kategori jika UT-daerah diubah
        'filter.upbjj'(newVal) {
            if (!newVal) {
                this.filter.kategori = '';
            }
        },
        // Watcher 2: Memantau perubahan status stok untuk memberikan notifikasi konsol
        stok: {
            handler() {
                console.log("Data stok telah mengalami perubahan (ditambah/diedit).");
            },
            deep: true
        }
    },
    methods: {
        resetFilter() {
            this.filter = { upbjj: '', kategori: '', butuhReorder: false, sortBy: '' };
        },
        simpanData() {
            if (this.editMode) {
                // Cari index dan perbarui data
                let index = this.stok.findIndex(s => s.kode === this.form.kode);
                if(index !== -1) {
                    this.$set(this.stok, index, { ...this.form });
                }
                this.editMode = false;
            } else {
                // Tambah data baru
                this.stok.push({ ...this.form });
            }
            this.resetForm();
        },
        editData(item) {
            this.editMode = true;
            this.form = { ...item };
        },
        batalEdit() {
            this.editMode = false;
            this.resetForm();
        },
        resetForm() {
            this.form = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', qty: '', safety: '', harga: '', catatanHTML: '' };
        }
    }
});