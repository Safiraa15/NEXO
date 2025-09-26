import {
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton,
  ModalBody, ModalFooter, Button, FormControl, FormLabel,
  Input, Select, Textarea, HStack, useToast
} from "@chakra-ui/react";
import { useState, useEffect } from "react";

export default function ActivityForm({ isOpen, onClose, onSave, activity }) {
  const toast = useToast();

  const defaultForm = {
    title: "",
    description: "",
    category: "workshop",  // ENUM: workshop, seminar, lomba, ojt, dll
    status: "mendatang",   // ENUM: mendatang, berlangsung, selesai, dibatalkan
    startDate: "",
    endDate: "",
    location: "",
    instructor: "",
    organizer: "",
    participants: 0,
    maxParticipants: 0,
    points: 0,
    tags: "",
  };

  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (activity) {
      setForm(activity);
    } else {
      setForm(defaultForm);
    }
  }, [activity]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      let res;
      if (activity) {
        // UPDATE
        res = await fetch(`http://localhost:5000/api/activities/${activity.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        // CREATE
        res = await fetch("http://localhost:5000/api/activities", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      if (!res.ok) throw new Error("Gagal menyimpan kegiatan");

      const data = await res.json();
      toast({
        title: activity ? "Kegiatan diperbarui" : "Kegiatan ditambahkan",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      onSave(data);
      setForm(defaultForm);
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
    <Modal isOpen={isOpen} onClose={handleCancel} size="xl" isCentered>
      <ModalOverlay />
      <ModalContent borderRadius="xl" p={2}>
        <ModalHeader fontWeight="bold" color="teal.700">
          {activity ? "Edit Kegiatan" : "Tambah Kegiatan Baru"}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={3} isRequired>
            <FormLabel>Judul</FormLabel>
            <Input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Judul kegiatan"
            />
          </FormControl>

          <FormControl mb={3}>
            <FormLabel>Deskripsi</FormLabel>
            <Textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Deskripsi singkat kegiatan"
            />
          </FormControl>

          <HStack mb={3}>
            <FormControl>
              <FormLabel>Kategori</FormLabel>
              <Select name="category" value={form.category} onChange={handleChange}>
                <option value="workshop">Workshop</option>
                <option value="seminar">Seminar</option>
                <option value="lomba">Lomba</option>
                <option value="ojt">OJT</option>
                <option value="lain">Lainnya</option>
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Status</FormLabel>
              <Select name="status" value={form.status} onChange={handleChange}>
                <option value="mendatang">Mendatang</option>
                <option value="berlangsung">Berlangsung</option>
                <option value="selesai">Selesai</option>
                <option value="dibatalkan">Dibatalkan</option>
              </Select>
            </FormControl>
          </HStack>

          <HStack mb={3}>
            <FormControl>
              <FormLabel>Tanggal Mulai</FormLabel>
              <Input type="date" name="startDate" value={form.startDate} onChange={handleChange} />
            </FormControl>
            <FormControl>
              <FormLabel>Tanggal Selesai</FormLabel>
              <Input type="date" name="endDate" value={form.endDate} onChange={handleChange} />
            </FormControl>
          </HStack>

          <FormControl mb={3}>
            <FormLabel>Lokasi</FormLabel>
            <Input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Contoh: Lab A2.1 atau Online"
            />
          </FormControl>

          <FormControl mb={3}>
            <FormLabel>Dosen/Instruktur</FormLabel>
            <Input
              name="instructor"
              value={form.instructor}
              onChange={handleChange}
              placeholder="Nama instruktur"
            />
          </FormControl>

          <FormControl mb={3}>
            <FormLabel>Penyelenggara</FormLabel>
            <Input
              name="organizer"
              value={form.organizer}
              onChange={handleChange}
              placeholder="Nama organisasi/instansi"
            />
          </FormControl>

          <HStack mb={3}>
            <FormControl>
              <FormLabel>Peserta Terdaftar</FormLabel>
              <Input
                type="number"
                name="participants"
                value={form.participants}
                onChange={handleChange}
              />
            </FormControl>
            <FormControl>
              <FormLabel>Maksimal Peserta</FormLabel>
              <Input
                type="number"
                name="maxParticipants"
                value={form.maxParticipants}
                onChange={handleChange}
              />
            </FormControl>
          </HStack>

          <FormControl mb={3}>
            <FormLabel>Poin</FormLabel>
            <Input
              type="number"
              name="points"
              value={form.points}
              onChange={handleChange}
              placeholder="Poin keikutsertaan"
            />
          </FormControl>

          <FormControl mb={3}>
            <FormLabel>Tags</FormLabel>
            <Input
              name="tags"
              value={form.tags}
              onChange={handleChange}
              placeholder="Pisahkan dengan koma (misal: react,nextjs,webdev)"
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
