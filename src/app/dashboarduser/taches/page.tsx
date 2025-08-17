"use client";

import { useEffect, useState } from "react";
import { Calendar, Plus } from "@untitledui/icons";
import { PenLine, Trash2 } from "lucide-react";
import { Dialog, DialogTrigger, Modal, ModalOverlay } from "@/components/application/modals/modal";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { Select } from "@/components/base/select/select";
import { TextArea } from "@/components/base/textarea/textarea";
import { IllustrationDemo } from "../components/Empty-states";
import { Toggle } from "@/components/base/toggle/toggle";

const Taches = () => {
    const [tacheForm, setTacheForm] = useState({
        titre: "",
        description: "",
        deadline: "",
        priorite: "Moyenne",
        statut: "En cours",
    });

    // ✅ CORRECTION 1: Initialisation sécurisée avec vérification typeof window
    const [listTaches, setListTache] = useState(() => {
        if (typeof window !== "undefined") {
            const tachesSauvegardees = localStorage.getItem("taches");
            return tachesSauvegardees ? JSON.parse(tachesSauvegardees) : [];
        }
        return [];
    });

    const [isOpen, setIsOpen] = useState(false);

    // ✅ CORRECTION 2: useEffect pour synchroniser avec localStorage
    useEffect(() => {
        if (typeof window !== "undefined") {
            localStorage.setItem("taches", JSON.stringify(listTaches));
        }
    }, [listTaches]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTacheForm((prev) => ({ ...prev, [name]: value }));
    };

    const ajouterTache = (e: React.FormEvent) => {
        e.preventDefault();
        const cleanTitre = tacheForm.titre.trim();
        if (cleanTitre === "") return;

        const existe = listTaches.some((t: any) => t.titre === cleanTitre);
        if (existe) {
            alert("Cette tâche existe déjà.");
            return;
        }

        const nouvelleTache = {
            id: Date.now(),
            ...tacheForm,
            titre: cleanTitre,
            termine: false,
        };

        setListTache((prev: any) => [...prev, nouvelleTache]);
        setTacheForm({
            titre: "",
            description: "",
            deadline: "",
            priorite: "Moyenne",
            statut: "En cours",
        });
        setIsOpen(false);
    };
    const basculerTerminee = (id: number) => {
        setListTache(listTaches.map((t: any) => (t.id === id ? { ...t, termine: !t.termine } : t)));
    };

    // ✅ CORRECTION 3: Fonction de suppression simplifiée et corrigée
    const supprimerTache = (id: number) => {
        // Debug
        setListTache((prevTaches: any[]) => {
            const nouvelleListe = prevTaches.filter((t: any) => t.id !== id);
            localStorage.setItem("taches", JSON.stringify(nouvelleListe));
            // Debug
            return nouvelleListe;
        });
    };

    const optionsPriorite = [
        { id: "Basse", label: "Basse" },
        { id: "Moyenne", label: "Moyenne" },
        { id: "Haute", label: "Haute" },
    ];

    const optionsStatut = [
        { id: "À faire", label: "À faire" },
        { id: "En cours", label: "En cours" },
    ];

    const getPriorityConfig = (priorite: string) => {
        switch (priorite) {
            case "Haute":
                return {
                    bg: "bg-gradient-to-r from-red-500 to-pink-500",
                    icon: "🔥",
                    shadow: "shadow-red-200",
                };
            case "Moyenne":
                return {
                    bg: "bg-gradient-to-r from-yellow-400 to-orange-500",
                    icon: "⚡",
                    shadow: "shadow-yellow-200",
                };
            case "Basse":
                return {
                    bg: "bg-gradient-to-r from-green-400 to-emerald-500",
                    icon: "🌱",
                    shadow: "shadow-green-200",
                };
            default:
                return {
                    bg: "bg-gradient-to-r from-gray-400 to-gray-500",
                    icon: "📋",
                    shadow: "shadow-gray-200",
                };
        }
    };

    const getStatusConfig = (statut: string) => {
        switch (statut) {
            case "Terminée":
                return {
                    bg: "bg-gradient-to-r from-green-100 to-emerald-100",
                    text: "text-green-800 ",
                    border: "border-green-200",
                    icon: "✅",
                };
            case "En retard":
                return {
                    bg: "bg-gradient-to-r from-red-100 to-rose-100",
                    text: "text-red-800",
                    border: "border-red-200",
                    icon: "⏰",
                };
            case "En cours":
                return {
                    bg: "bg-gradient-to-r from-blue-100 to-sky-100",
                    text: "text-blue-800",
                    border: "border-blue-200",
                    icon: "⚡",
                };
            case "À faire":
                return {
                    bg: "bg-gradient-to-r from-purple-100 to-violet-100",
                    text: "text-purple-800",
                    border: "border-purple-200",
                    icon: "📝",
                };
            default:
                return {
                    bg: "bg-gradient-to-r from-gray-100 to-slate-100",
                    text: "text-gray-800",
                    border: "border-gray-200",
                    icon: "📋",
                };
        }
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return "Date non définie";
        try {
            return new Date(dateString).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
            });
        } catch {
            return "Date invalide";
        }
    };

    return (
        <div className="ml-35 min-h-screen p-6">
            <div className="mx-auto max-w-6xl">
                {listTaches.length > 0 ? (
                    <div>
                        <div className="mb-8 flex items-center justify-between">
                            <div>
                                <h2 className="text-4xl font-bold text-white">Mes Tâches</h2>
                                <p className="text-gray-500">
                                    {listTaches.length} tâche{listTaches.length > 1 ? "s" : ""} en cours
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <Button
                                    size="lg"
                                    className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg transition-all duration-200 hover:from-indigo-600 hover:to-purple-700 hover:shadow-xl"
                                    iconLeading={Plus}
                                    onClick={() => setIsOpen(true)}
                                >
                                    Ajouter une tâche
                                </Button>
                            </div>
                        </div>

                        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {listTaches.map((tache: any) => {
                                const priorityConfig = getPriorityConfig(tache.priorite);
                                const statusConfig = getStatusConfig(tache.statut);

                                return (
                                    <li
                                        key={tache.id}
                                        className={`group relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-200 p-6 shadow-lg shadow-black/5 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/10 ${tache.termine ? "opacity-50" : ""}`}
                                    >
                                        {/* Gradient accent bar */}
                                        <div className={`absolute top-0 left-0 h-2 w-full ${priorityConfig.bg}`} />
                                        {/* Priority badge */}
                                        <div className="absolute top-4 right-4">
                                            <div
                                                className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-lg ${priorityConfig.bg} ${priorityConfig.shadow}`}
                                            >
                                                <span>{priorityConfig.icon}</span>
                                                <span>{tache.priorite}</span>
                                            </div>
                                        </div>
                                        {/* Content */}
                                        <div className="mb-4 pr-20">
                                            <h3 className="mb-2 text-xl font-bold text-gray-900 transition-colors group-hover:text-indigo-600">
                                                {tache.titre}
                                            </h3>
                                            <p className="line-clamp-2 text-sm leading-relaxed text-gray-600">{tache.description || "Aucune description"}</p>
                                        </div>
                                        {/* ✅ AJOUT DEBUG: Affichage de l'ID */}
                                        {/* Metadata */}
                                        <div className="mb-4 space-y-2">
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <Calendar className="h-3.5 w-3.5" />
                                                <span>{formatDate(tache.deadline)}</span>
                                            </div>

                                            <div
                                                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
                                            >
                                                <span>{statusConfig.icon}</span>
                                                <span>{tache.statut}</span>
                                            </div>
                                        </div>
                                        {/* Actions */}
                                       <div className="flex justify-between items-center">
                                         <div>
                                            <Toggle size="sm" />
                                        </div>
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="group/btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-all hover:scale-110 hover:bg-blue-100 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none">
                                                <PenLine className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
                                            </button>
                                            {/* ✅ CORRECTION 5: Bouton de suppression avec gestion d'événement améliorée */}
                                            <Button
                                                className="group/btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-red-50 text-red-600 transition-all hover:scale-110 hover:bg-red-100 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none"
                                                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();

                                                    supprimerTache(tache.id);
                                                }}
                                                type="button"
                                            >
                                                <Trash2 className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
                                            </Button>
                                        </div>
                                       </div>
                                        {/* Hover effect overlay */}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ) : (
                    <div className="flex h-screen items-center justify-center">
                        <IllustrationDemo onClick={() => setIsOpen(true)} />
                    </div>
                )}

                {isOpen && (
                    <DialogTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
                        <ModalOverlay isDismissable>
                            <Modal>
                                <Dialog>
                                    <div className="w-full max-w-md p-6">
                                        <h3 className="mb-4 text-center text-2xl font-bold text-white">Nouvelle tâche</h3>

                                        <div className="w-[500px] rounded-xl bg-gray-950 p-6 text-white shadow-2xl backdrop-blur-md">
                                            <Form onSubmit={ajouterTache} className="space-y-4">
                                                {/* Titre */}
                                                <div>
                                                    <label className="mb-2 block text-sm font-medium">Nom de la tâche</label>
                                                    <Input
                                                        type="text"
                                                        name="titre"
                                                        placeholder="Ex : Réviser le projet"
                                                        className="w-full rounded border-none bg-gray-800 text-white placeholder:text-gray-400"
                                                        value={tacheForm.titre}
                                                        onChange={(value: string) =>
                                                            handleChange({
                                                                target: { name: "titre", value },
                                                            } as React.ChangeEvent<HTMLInputElement>)
                                                        }
                                                    />
                                                </div>

                                                {/* Description */}
                                                <div>
                                                    <label className="mb-2 block text-sm font-medium">Description</label>
                                                    <TextArea
                                                        name="description"
                                                        placeholder="Détails de la tâche..."
                                                        className="w-full rounded border-none bg-gray-800 text-white placeholder:text-gray-400"
                                                        value={tacheForm.description}
                                                        onChange={(value: string) =>
                                                            handleChange({
                                                                target: { name: "description", value },
                                                            } as React.ChangeEvent<HTMLInputElement>)
                                                        }
                                                        rows={3}
                                                    />
                                                </div>

                                                {/* Date limite */}
                                                <div>
                                                    <label className="mb-2 block text-sm font-medium">Date limite</label>
                                                    <Input
                                                        type="date"
                                                        name="deadline"
                                                        className="w-full rounded border-none bg-gray-800 text-white"
                                                        value={tacheForm.deadline}
                                                        onChange={(value: string) =>
                                                            handleChange({
                                                                target: { name: "deadline", value },
                                                            } as React.ChangeEvent<HTMLInputElement>)
                                                        }
                                                    />
                                                </div>

                                                {/* Priorité & Statut */}
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="mb-2 block text-sm font-medium">Priorité</label>
                                                        <Select
                                                            name="priorite"
                                                            className="w-full rounded border-none bg-gray-800 text-white"
                                                            selectedKey={tacheForm.priorite}
                                                            onSelectionChange={(key) =>
                                                                handleChange({
                                                                    target: { name: "priorite", value: String(key) },
                                                                } as React.ChangeEvent<HTMLInputElement>)
                                                            }
                                                            placeholder="Choisir"
                                                            items={optionsPriorite}
                                                        >
                                                            {(item) => (
                                                                <Select.Item id={item.id} textValue={item.label}>
                                                                    {item.label}
                                                                </Select.Item>
                                                            )}
                                                        </Select>
                                                    </div>

                                                    <div>
                                                        <label className="mb-2 block text-sm font-medium">Statut</label>
                                                        <Select
                                                            name="statut"
                                                            className="w-full rounded border-none bg-gray-800 text-white"
                                                            selectedKey={tacheForm.statut}
                                                            onSelectionChange={(key) =>
                                                                handleChange({
                                                                    target: { name: "statut", value: String(key) },
                                                                } as React.ChangeEvent<HTMLInputElement>)
                                                            }
                                                            placeholder="Choisir"
                                                            items={optionsStatut}
                                                        >
                                                            {(item) => (
                                                                <Select.Item id={item.id} textValue={item.label}>
                                                                    {item.label}
                                                                </Select.Item>
                                                            )}
                                                        </Select>
                                                    </div>
                                                </div>

                                                {/* Boutons */}
                                                <div className="flex items-center justify-center space-x-3 pt-4">
                                                    <Button
                                                        type="button"
                                                        onClick={() => setIsOpen(false)}
                                                        className="w-full rounded bg-gray-700 px-4 py-2 text-gray-300 transition-colors hover:bg-gray-600"
                                                    >
                                                        Annuler
                                                    </Button>
                                                    <Button
                                                        type="submit"
                                                        className="w-full rounded bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 font-semibold text-white transition-all hover:from-indigo-600 hover:to-purple-700"
                                                    >
                                                        Créer
                                                    </Button>
                                                </div>
                                            </Form>
                                        </div>
                                    </div>
                                </Dialog>
                            </Modal>
                        </ModalOverlay>
                    </DialogTrigger>
                )}
            </div>
        </div>
    );
};

export default Taches;
