"use client";

import { Plus } from "@untitledui/icons";
import { EmptyState } from "@/components/application/empty-state/empty-state";
import { Button } from "@/components/base/buttons/button";

interface IllustrationDemoProps {
    onClick: () => void;
}

export const IllustrationDemo = ({ onClick }: IllustrationDemoProps) => (
    <EmptyState size="md">
        <EmptyState.Header pattern="grid">
            <EmptyState.Illustration type="cloud" />
        </EmptyState.Header>

        <EmptyState.Content>
            <EmptyState.Title>Aucune tâche </EmptyState.Title>
            <EmptyState.Description>Commencez dès maintenant à créer vos tâches pour ne rien oublier</EmptyState.Description>
        </EmptyState.Content>

        <EmptyState.Footer>
            <Button size="lg" className="bg-transparent hover:bg-transparent hover:text-white" iconLeading={Plus} onClick={onClick}>
                Ajouter une tâche
            </Button>
        </EmptyState.Footer>
    </EmptyState>
);
