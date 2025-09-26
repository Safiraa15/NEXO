import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton,
  ModalBody, ModalFooter, Button, FormControl, FormLabel,
  Input, Select, HStack, useToast
} from "@chakra-ui/react";
import { useState, useEffect } from "react";

export default function ScheduleForm({ isOpen, onClose, onSave, schedule }) {
  const toast = useToast();

  const defaultForm = {
    name: "",
    type: "kampus",   // sesuai DB ENUM('kampus','lain')
    day: "Senin",     // ENUM hari
    startTime: "",
    endTime: "",
    lecturer: "",
    location: "",
  };

  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (schedule) {
      setForm(schedule);
    } else {
      setForm(defaultForm);
    }
  }, [schedule]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      let res;
      if (schedule) {
        // UPDATE
        res = await fetch(`http://localhost:5000/api/schedules/${schedule.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        // CREATE
        res = await fetch("http://localhost:5000/api/schedules", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      if (!res.ok) throw new Error("Gagal menyimpan jadwal");

      const data = await res.json();
      toast({
        title: schedule ? "Jadwal diperbarui" : "Jadwal ditambahkan",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      onSave(data);
      setForm(defaultForm); // reset form
      onClose();
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  const handleCancel = () => {
    setForm(defaultForm);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleCancel} isCentered>
      <ModalOverlay />
      <ModalContent borderRadius="xl" p={2}>
        <ModalHeader fontWeight="bold" color="teal.700">
          {schedule ? "Edit Jadwal" : "Tambah Jadwal Baru"}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={3} isRequired>
            <FormLabel>Nama Kegiatan</FormLabel>
            <Input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nama kegiatan atau mata kuliah"
            />
          </FormControl>

          <HStack mb={3}>
            <FormControl>
              <FormLabel>Kategori</FormLabel>
              <Select name="type" value={form.type} onChange={handleChange}>
                <option value="kampus">Jadwal Kampus</option>
                <option value="lain">Jadwal Lain</option>
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Hari</FormLabel>
              <Select name="day" value={form.day} onChange={handleChange}>
                {["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"].map((h)=>(
                  <option key={h} value={h}>{h}</option>
                ))}
              </Select>
            </FormControl>
          </HStack>

          <HStack mb={3}>
            <FormControl>
              <FormLabel>Waktu Mulai</FormLabel>
              <Input type="time" name="startTime" value={form.startTime} onChange={handleChange} />
            </FormControl>
            <FormControl>
              <FormLabel>Waktu Selesai</FormLabel>
              <Input type="time" name="endTime" value={form.endTime} onChange={handleChange} />
            </FormControl>
          </HStack>

          <FormControl mb={3}>
            <FormLabel>Ruangan/Lokasi</FormLabel>
            <Input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Contoh: A2.3 atau Online"
            />
          </FormControl>

          <FormControl mb={3}>
            <FormLabel>Dosen/Instruktur</FormLabel>
            <Input
              name="lecturer"
              value={form.lecturer}
              onChange={handleChange}
              placeholder="Nama dosen atau instruktur"
            />
          </FormControl>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" mr={3} onClick={handleCancel}>
            Batal
          </Button>
          <Button colorScheme="teal" onClick={handleSubmit}>
            Simpan
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
