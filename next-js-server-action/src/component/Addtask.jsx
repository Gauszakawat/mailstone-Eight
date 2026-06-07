"use client";

import {CirclePlus} from "@gravity-ui/icons";
import {Button, Input, Label, Modal, Surface, TextField} from "@heroui/react";

export function Addtasks({createtask}) {
  return (
    <Modal>
      <Button variant="secondary">Open Contact Form</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <CirclePlus className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Add Task</Modal.Heading>
            
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form action={createtask} className="flex flex-col gap-4">
                  <TextField className="w-full" name="title" type="text" variant="secondary">
                    <Label>title</Label>
                    <Input placeholder="Enter your Task title" />
                  </TextField>
                  <TextField className="w-full" name="description" type="text" variant="secondary">
                    <Label>description</Label>
                    <Input placeholder="Enter your description" />
                  </TextField>
                  <TextField className="w-full" name="status" type="text" variant="secondary">
                    <Label>status</Label>
                    <Input placeholder="Enter your status " />
                  </TextField>
                  <TextField className="w-full" name="priority" variant="secondary">
                    <Label>priority</Label>
                    <Input placeholder="Enter your priority " />
                  </TextField>
                  <TextField className="w-full" name="assigned_to" variant="secondary">
                    <Label>assigned to</Label>
                    <Input placeholder="Enter your assigned to date" />
                  </TextField>
                </form>
              </Surface>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button type="submit" slot="close">Submite Task</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}